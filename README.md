# CampusLostAndFound

Mobile Application Development — Practical Tutorial 09 (Cloud Databases in React Native)  
Department of Statistics & Computer Science, University of Kelaniya

## Overview
**CampusLostAndFound** is an Expo React Native mobile application built using **Firebase Cloud Firestore**. It allows campus users to post, view, update, and delete lost and found item notices with real-time cloud synchronization across devices.

## Technologies Used
- **React Native (Expo & Expo Router)**
- **TypeScript**
- **Firebase JavaScript Modular Web SDK (`firebase`)**
- **Cloud Firestore** (NoSQL Cloud Database with `onSnapshot` real-time listeners)
- **Expo Vector Icons (`@expo/vector-icons`)**

## What Was Built
- **Firebase Integration (`config/firebaseConfig.ts`)**: Configured and initialized Firebase and Cloud Firestore using the Modular Web SDK.
- **Firestore CRUD Service (`services/itemService.ts`)**: Implemented `addItem`, `subscribeToItems` (real-time `onSnapshot` listener), `updateItem`, `toggleItemStatus`, and `deleteItem` connected to the `lost_items` collection.
- **Dashboard & Real-Time UI (`app/index.tsx`)**:
  - Fixed summary header displaying live **Lost Items** and **Found Items** counts.
  - Filter chips (**All**, **Lost**, **Found**) to filter notices dynamically.
  - Scrollable real-time feed of lost/found cards with one-tap status toggling (**Mark as Found** / **Mark as Lost**), editing, and delete confirmation alerts.
  - Slide-up modal supporting both **Post New Notice** and **Edit Notice**.
- **Output Screenshots**: Saved in the `Output_Screens/` folder demonstrating the app UI and Cloud Firestore database updates.