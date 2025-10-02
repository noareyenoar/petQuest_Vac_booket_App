# Pet Guardian Quest Blueprint

## Overview

Pet Guardian Quest is an application designed to help pet owners stay on top of their pet's health by turning their pet's healthcare into a fun and rewarding quest-based system. Pet owners can register their pets, view recommended health-related "quests," and track their pet's progress, earning experience points (XP) for each completed quest.

## Style, Design, and Features

### Core Functionality

- **Pet Registration and Search:** Pet owners can register their pets by providing their phone number, the pet's name, type (dog or cat), and age. They can then search for their pet's records using their phone number and the pet's name.
- **Quest System:** The application features a quest system where health-related tasks, such as vaccinations and parasite prevention, are presented as quests. Quests have different priorities (high, normal, low) and award a certain amount of XP upon completion.
- **XP and Gamification:** Pets earn XP for completing quests, adding a fun, gamified element to pet healthcare. A pet's total XP is displayed on their profile.
- **Recommended Quests:** The application's `QuestService` includes a rule engine that recommends quests based on the pet's age, type, and quest history.
- **Clinic Integration:** A dedicated "Clinic" page allows veterinary clinics to easily record pet visits and mark quests as complete, automatically updating the pet's records and XP.

### Visual Design

- **User-Friendly Interface:** The application features a clean, intuitive, and mobile-responsive interface that makes it easy for pet owners and clinic staff to use.
- **Visual Cues:** The UI uses visual cues, such as color-coded priority badges for quests, to help users quickly understand important information.
- **Engaging and Modern:** The design is modern and engaging, with a focus on creating a positive and rewarding user experience.

### Technical Implementation

- **Standalone Components:** The application is built entirely with standalone components, following modern Angular best practices.
- **Signals for State Management:** Signals are used for all local component state, ensuring efficient and predictable state management.
- **Firestore Integration:** The application uses Firestore as its backend to store all pet, quest, and record data.
- **`FirestoreService`:** A dedicated `FirestoreService` abstracts all Firestore interactions, making the code clean, modular, and easy to maintain.

## Current Implementation Plan

- **Initial Setup and Core Features (Completed):**
    - Set up the initial Angular project.
    - Implemented the pet registration and search functionality.
    - Created the quest system with different priorities and XP rewards.
    - Developed the `QuestService` with a rule engine for recommending quests.
- **Clinic Integration (Completed):**
    - Created the "Clinic" page for recording pet visits.
    - Integrated the clinic page with the quest and XP system.
- **XP Display and Calculation (Completed):**
    - Implemented the `calculateXp` method in the `QuestService`.
    - Updated the clinic page to award XP when quests are completed.
    - Displayed the pet's total XP on their profile page.
- **Display Quest XP (Completed):**
    - Updated the `RecommendedQuest` interface to include the `xp` property.
    - Modified the `QuestService` to populate the `xp` for recommended quests.
    - Updated the main page to display the XP for both recommended and completed quests.

