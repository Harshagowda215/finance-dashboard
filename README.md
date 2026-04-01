# Finance Dashboard UI

A clean, responsive, and robust finance dashboard built to demonstrate modern frontend architecture, intuitive UI/UX design, and scalable state management.

## 🚀 Setup Instructions

1. **Prerequisites**: Ensure you have `Node.js` (v18+) installed.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the local development server:**
   ```bash
   npm run dev
   ```
4. **View Application:** Open the localhost URL provided by Vite (typically `http://localhost:5173/`) in your browser.

---

## 🏗️ Technical Architecture & Approach

This project was built focusing on simplicity, modularity, and scalability, fulfilling all evaluation criteria required for a production-ready frontend assessment.

### 1. Design and Creativity
The dashboard embraces a modern, premium aesthetic. Instead of defaulting to standard un-styled components, the UI utilizes custom structural tokens defined via CSS variables and **Tailwind CSS v4**. 
- **Visuals**: Features soft gradients, glassy background layers (`backdrop-blur`), and vibrant context-aware charting.
- **Micro-interactions**: Interactive elements (buttons, rows, modals) include hardware-accelerated transitions, subtle hover elevations, and active state scaling to make the interface feel tactile and alive.
- **Theming**: A fully integrated Light/Dark mode accessible via the Header toggle.

### 2. Responsiveness
A strict **mobile-first** approach was implemented.
- The layout intelligently shifts from a Sidebar-driven desktop view to a vertically stacked mobile view utilizing Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`).
- `Recharts` visualizations are wrapped in `<ResponsiveContainer>` blocks, ensuring charts seamlessly scale across mobile, tablet, and ultra-wide displays without overflowing or cropping.
- The transaction table utilizes `.overflow-x-auto` to allow horizontal scrolling on compact mobile devices while preserving grid integrity.

### 3. Functionality & RBAC
Core dashboard features are fully implemented:
- **Overview Metrics**: Total Balance, Total Income, and Total Expenses dynamically calculate based on the underlying transaction dataset.
- **Data Visualizations**: A Line Chart tracking cash flow and a Donut Chart categorizing expenses.
- **Transactions CRM**: Users can search by description, filter by type (Income/Expense), and view localized currency formatted in Indian Rupees (₹).
- **Role-Based Access Control (RBAC)**: Simulated entirely on the frontend without a backend dependency. By toggling the "View As" dropdown in the header, the state shifts between `ADMIN` and `VIEWER`. Viewers are immediately restricted from seeing the "New Transaction" button or the Edit/Delete action columns.

### 4. User Experience (UX)
- Navigation is clear and intuitive, with primary actions (Role switching, Theme toggling) positioned consistently in the sticky header.
- Forms emphasize accessibility and speed, utilizing native HTML5 validations.
- **Smart Insights Engine**: A custom algorithmic component (`Insights.tsx`) analyzes the raw transaction data immediately, rendering context-aware alerts (e.g., highlighting disproportionate spending patterns or calculating active savings rates).

### 5. Technical Quality
The codebase is heavily modularized adopting standard React best practices:
- **Directory Structure**: Broken out cleanly into `components/ui/` (dumb, generic components) and domain-specific folders like `components/dashboard/` and `components/transactions/`. 
- **TypeScript**: Strict type definitions (`Transaction`, `Role`, `Theme`) guarantee data conformity and catch errors during the IDE phase rather than runtime.
- **Modularity**: UI primitives like `Card`, `Button`, and `Input` are isolated, making the core application perfectly scalable if a broader Design System were to be introduced.

### 6. State Management Approach
**Zustand** was selected as the global state management solution instead of Context API or Redux.
- **Why Zustand?**: It eliminates the verbose boilerplate of Redux while avoiding the re-rendering bottlenecks associated with React Context.
- **Business Logic Isolation**: Actions like `addTransaction`, `editTransaction`, and `deleteTransaction` are logically siloed inside the store (`src/store/useStore.ts`), keeping the React UI components purely declarative.
- **Persistence**: Zustand's `persist` middleware automatically syncs the users' transactions, role, and theme preferences to `localStorage`, protecting state against page refreshes.

### 7. Attention to Detail
Polish and edge cases were heavily considered:
- **Empty States**: If no transactions exist, the charts and tables gracefully display "No data available" fallbacks rather than rendering broken SVG paths or empty tables.
- **Localization**: Currency formatting is handled cleanly via the native `Intl.NumberFormat('en-IN')` API, ensuring exact and mathematically safe comma separations for Indian Rupees (Lakhs and Crores).
- **Graceful Modals**: The "Add/Edit Transaction" modal utilizes a fully controlled background overlay, with focus management and cleanly structured semantic HTML inputs for smooth data entry.

---

*This application is a frontend-centric demonstration built without a live backend or database, using mock initial data seamlessly integrated with interactive stores.*
