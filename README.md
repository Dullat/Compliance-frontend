# Compliance Analysis - Frontend

React web application for managing companies, products, regulatory frameworks, and generating AI-powered compliance reports. Built with React, Material-UI, and `@toolpad/core`.

**Status: MVP is ready**

## Tech Stack
- **Framework:** React 19 + Vite 
- **UI & Layout:** Material-UI, `@toolpad/core` , Emotion, and Styled-components
- **Routing:** React Router
- **HTTP Client:** Axios (configured with cookies for JWT session management)
- **Markdown Rendering:** React Markdown + Remark GFM (for showing AI report summaries)
- **Toast Notifications:** React Toastify

## Folder Structure
- `src/api/`: Axios instance configuration and global response interceptor.
- `src/components/`: Reusable forms like `AddOrganizationForm` and `AddProductForm`.
- `src/context/`: AuthContext (tracks JWT logins) and ThemeContext.
- `src/layouts/`: Base UI layouts and navigation configuration.
- `src/pages/`:
  - `auth/`: Signin, Signup, and Logout pages.
  - `ComplianceEngine.jsx`: Selects a product and framework to run the RAG compliance scanner.
  - `DashBoard.jsx`: Overview stats.
  - `Organizations.jsx`: List and manage company profiles.
  - `Product.jsx`: List and manage products.
  - `Reports.jsx`: List past generated compliance reports.
  - `RuleAndPolicies.jsx`: Displays loaded compliance frameworks.
