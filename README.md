# Full-Stack Loan Eligibility & Evaluation System

## 📌 Project Overview
The **Loan Eligibility and Evaluation System** is a robust Full-Stack MERN application designed to automatically assess loan applications. It evaluates user eligibility based on key financial metrics (CIBIL score, Monthly Income, Employment Type, and Existing Loan Obligations) and matches users with eligible bank offers.

## 🚀 Features
- **User Authentication:** Secure JWT-based Registration and Login system.
- **Eligibility Checking Engine:** Real-time loan evaluation based on the FOIR (Fixed Obligation to Income Ratio) model.
- **Dynamic Bank Offers:** Calculates maximum loan limits and EMIs for various banks (SBI, HDFC, ICICI, etc.) across multiple loan types (Home, Car, Education, etc.).
- **Application History:** A dedicated dashboard for users to review their past loan applications and statuses.
- **Asset-Backed Loans:** Evaluates edge cases where users with insufficient income can provide collateral for loan approval.

## 🛠️ Technology Stack
- **Frontend:** React.js, Vite, React Router, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JSON Web Tokens (JWT), bcrypt

## 📁 Project Structure
- `/frontend` - React Vite application
- `/backend` - Node/Express server and MongoDB models
- `start.bat` - Quick execution script to boot up the entire stack locally

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd "fullstack final project"
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Run the Application:**
   For Windows users, simply double click the `start.bat` file in the root directory. It will automatically start:
   - The MongoDB database.
   - The Node.js backend server (Port 5000).
   - The Vite frontend server.

## 📄 Project Documentation & Videos

Below are the important links related to the project submission, including the official project report and the required explanation videos.

* **Project Report Documentation:** [View Project Report](https://docs.google.com/document/d/1ZTVSYVbp89GVUC18A6ANGO0GE1eVD7Yo/edit?usp=drive_link)
  * *Contains the complete flow of the project, architecture details, and official documentation.*

* **Installation & Setup Video:** [Watch Installation Video](https://drive.google.com/file/d/1uje3N4pqQNdTdXryc5ARnu3ERycSadb5/view?usp=drivesdk)
  * *A step-by-step walkthrough on how to start the frontend, backend, and database servers locally.*

* **Project Overview & Frontend Video:** [Watch Frontend Video](https://drive.google.com/file/d/1v8Qu-vLDFHEVna6UafeYDB-6CpsccXXu/view?usp=drivesdk)
  * *A complete demonstration of the project from a user's perspective, including the UI design and workflow.*

* **Code Explanation (Backend) Video:** [Watch Backend Video](https://drive.google.com/file/d/1hIfb_PCdtwH8CSQIiw4aqyjQWzIjcZab/view?usp=drivesdk)
  * *An in-depth explanation of the MERN stack architecture, backend controllers, and the loan eligibility algorithm.*
