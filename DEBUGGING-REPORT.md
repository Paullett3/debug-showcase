🛠️ React Debugging Assignment Report

**Student:** Paullette Ndungu
**Date:** 2026-01-20
**Project:** Custom Debugging Challenge

Overview
I created a sample application with deliberate errors in **Data Flow (Props) and **State Management. Using React Developer Tools, I diagnosed and resolved two critical issues.

 Issue 1: Data Not Rendering (Prop Mismatch)
Observation: The `UserCard` component displayed "User: " with no name attached.
Diagnosis:
 1. Opened React Dev Tools and selected `<UserCard />`.
 2. Inspected the Props pane.
 3. Found that the parent was passing a prop named `username`, but the component logic (`{props.name}`) was looking for `name`.
Solution: Renamed the prop in `App.js` to `<UserCard name="Paullette" />`.
Verification:The name now renders correctly in the UI.

 Issue 2: UI Not Updating (State Mutation)
Observation:Clicking the "Increment" button logged the correct number to the console, but the screen remained at 0.
Diagnosis:
    1. Selected `<App />` in React Dev Tools.
    2. Monitored the `State` hook while clicking.
    3. The state value did not change, indicating a **Direct Mutation** error (`count = count + 1`) which bypasses React's render cycle.
Solution:Refactored the function to use the state setter: `setCount(count + 1)`.
Verification:Clicking the button now updates both the UI and the Dev Tools state instantly.
 3. Diagnosis Evidence
I inspected the `<App>` component state. As shown below, the state remains at `0` despite the console logs updating.

![React Dev Tools Showing Broken State](./screenshots/bug-evidence.png)