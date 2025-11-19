***

# Focii Backend

The backend infrastructure for **Focii**, a self-development platform designed to help users manage their productivity and personal growth. This system powers features such as a To-Do Wall for notes and reminders, and a "Saved Works" vault to organize assets from external platforms like YouTube and Instagram.

## 🚀 Features

*   **User Authentication:** Secure Signup and Login functionality using JWT (JSON Web Tokens) stored in HTTP-only cookies.
*   **To-Do Wall:** A comprehensive system to Create, Read, Update, and Delete (CRUD) personal notes, reminders, and tasks. Includes status tracking (`pending`/`completed`).
*   **Saved Works:** A dedicated feature to save and organize external links (URLs) and assets for future reference.
*   **Secure Data:** Password hashing using `bcrypt` and protected routes via authentication middleware.

## 🛠️ Tech Stack

*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB (via Mongoose ODM)
*   **Authentication:** JWT (jsonwebtoken) & Bcrypt
*   **Environment:** Dotenv

## 📂 Project Structure

Based on the provided files, the folder structure is organized as follows:

```text
focii-backend/
├── Middleware/
│   └── authenticator.js   # Auth middleware (verifies JWT)
├── Models/
│   ├── usermodel.js       # User schema
│   ├── todomodel.js       # To-Do/Note schema
│   └── savedworks.js      # Saved Works schema
├── useroperation/
│   └── useroperation.js   # User business logic
├── todooperation/
│   └── todo.js            # To-Do business logic
├── savedworksoperation/
│   └── swoperation.js     # Saved Works business logic
├── routes/
│   ├── user.router.js     # Auth routes
│   ├── todo.router.js     # To-Do routes
│   └── sw.router.js       # Saved Works routes
└── index.js               # (Entry point - Assumed)
```

## ⚙️ Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/focii-backend.git
    cd focii-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install express mongoose jsonwebtoken bcrypt dotenv
    ```

3.  **Environment Variables:**
    Create a `.env` file in the root directory and add the following:
    ```env
    PORT=3000
    MONGO_URI=your_mongodb_connection_string
    SECRET_KEY=your_jwt_secret_key
    ```

4.  **Run the server:**
    ```bash
    npm start
    ```

## 📡 API Endpoints

### 👤 User Authentication
| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| `POST` | `/login` | Authenticate user & set cookie | `email`, `password` |
| `POST` | `/signup` | Register a new user | `username`, `email`, `password`, `userid` |

### 📝 To-Do Wall
*All endpoints require Authentication Cookie.*

| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| `POST` | `/createtodo` | Create a new task/note | `userid`, `id`, `title`, `content`, `status` |
| `POST` | `/updatetodo` | Update an existing task | `id`, `title`, `content`, `status`, `lastupdated` |
| `POST` | `/deletetodo` | Delete a task | `id` |
| `POST` | `/gettodo` | Fetch all tasks for the logged-in user | *(None - uses Auth token)* |

### 💾 Saved Works (Assets)
*All endpoints require Authentication Cookie.*

| Method | Endpoint | Description | Body Parameters |
| :--- | :--- | :--- | :--- |
| `POST` | `/createsw` | Save a new work/URL | `name`, `url`, `userid`, `id` |
| `POST` | `/updatesw` | Update a saved work | `id`, `name`, `url` |
| `POST` | `/deletesw` | Remove a saved work | `id` |
| `POST` | `/getsw` | Fetch all saved works | `userid` |

## 🗄️ Database Schemas

### User
*   `username`, `email`, `password`, `userid`

### To-Do (TodoModel)
*   `id`: Unique identifier for the note
*   `title`: Title of the note
*   `content`: Main body of the note
*   `status`: `pending` or `completed`
*   `sharable`: Boolean flag for sharing (Planned)

### Saved Works (SavedWorkModel)
*   `name`: Name/Title of the resource
*   `url`: Link to the resource (YouTube/Instagram)
*   `createdon` & `lastupdated`: Timestamps

## 🤝 Contributing

1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## 📄 License

Distributed under the MIT License.