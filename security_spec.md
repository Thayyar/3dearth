# Security Specification: Metropolis Star Tracker

This document outlines the validation rules and physical invariants required to secure user profiles and their starred city mappings under Firebase Firestore.

## Data Invariants

1. **User Ownership**: A user profile (`/users/{userId}`) can only be created and updated by the authenticated user whose `request.auth.uid` exactly matches `{userId}`.
2. **Starred Cities Limit & Ownership**: A user can star cities inside their private `/users/{userId}/stars/{cityId}` collection. Only the matching `userId` can read or write these stars.
3. **Data Integrity**: Every saved city ID must be a non-empty string under 128 characters, matching a valid identifier format.
4. **Verified Emails**: Access to writing must require a valid authenticated identity.

## The "Dirty Dozen" Payloads (Vulnerability Scenarios)

These payloads try to break system rules and should be rejected under standard client access:

1. **S1 (Identity Spoofing)**: Trying to write a user profile for user `U_VICTIM` while authenticated as `U_ATTACKER`.
2. **S2 (Privilege Escalation)**: Trying to inject `isAdmin: true` or a role field into the user profile.
3. **S3 (Answering for Others)**: Trying to write a starred city under user `U_VICTIM`'s subcollection while authenticated as `U_ATTACKER`.
4. **S4 (ID Poisoning)**: Creating a starred city with an excessively long random string ID containing junk characters.
5. **S5 (Time Spoofing)**: Providing a spoofed client timestamp for `createdAt` instead of a server timestamp.
6. **S6 (Immutability Violation)**: Attempting to modify `createdAt` during a profile update.
7. **S7 (Query Scraping)**: Reading all starred cities across the entire system without restricting the list queries to the user's own UID.
8. **S8 (Orphaned Reference)**: Writing a star with an empty or missing `cityId`.
9. **S9 (Zero-Length Boundaries)**: Submitting a profile update where username/email is a zero-length string.
10. **S10 (Anomalous Fields)**: Writing extra unmapped properties ("ghost keys") like `bonusData: true` inside a star document.
11. **S11 (Type Confusion)**: Attempting to save a boolean instead of a string for `cityId`.
12. **S12 (XSS Target)**: Setting `cityId` to an HTML injection string mimicking script tags.

## Rules Specification

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Default Deny
    match /{document=**} {
      allow read, write: if false;
    }

    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return isSignedIn() && request.auth.uid == userId;
    }

    function isValidId(id) {
      return id is string && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\-]+$');
    }

    function incoming() {
      return request.resource.data;
    }

    function existing() {
      return resource.data;
    }

    // Validation schemas
    function isValidUser(data) {
      return data.keys().hasAll(['uid', 'email', 'createdAt', 'updatedAt'])
        && data.keys().size() == 4
        && data.uid is string
        && data.uid == request.auth.uid
        && data.email is string
        && data.email.size() > 0 && data.email.size() <= 256
        && data.createdAt is timestamp
        && data.updatedAt is timestamp;
    }

    function isValidStarredCity(data, cityId) {
      return data.keys().hasAll(['cityId', 'createdAt'])
        && data.keys().size() == 2
        && data.cityId is string
        && data.cityId == cityId
        && data.createdAt is timestamp;
    }

    // Matching Collections
    match /users/{userId} {
      allow get: if isOwner(userId);
      allow create: if isOwner(userId) 
        && isValidId(userId) 
        && isValidUser(incoming()) 
        && incoming().createdAt == request.time
        && incoming().updatedAt == request.time;
      
      allow update: if isOwner(userId) 
        && isValidId(userId) 
        && isValidUser(incoming())
        && incoming().createdAt == existing().createdAt
        && incoming().updatedAt == request.time
        && incoming().diff(existing()).affectedKeys().hasOnly(['email', 'updatedAt']);

      allow delete: if false; // Profiles are permanent

      // Subcollection for starred labs
      match /stars/{cityId} {
        allow get, list: if isOwner(userId);
        
        allow create: if isOwner(userId)
          && isValidId(userId)
          && isValidId(cityId)
          && isValidStarredCity(incoming(), cityId)
          && incoming().createdAt == request.time;

        allow delete: if isOwner(userId)
          && isValidId(userId)
          && isValidId(cityId);
      }
    }
  }
}
```
