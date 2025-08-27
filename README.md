# Deep Find Blog

**Deep Find Blog** is a content management system (CMS). Users can create, read, update, and delete posts, as well as manage comments and categories.

### Technologies
- **Node.js**: For building the API.
- **Express**: For routing and middleware.
- **MongoDB**: For data storage.
- **Mongoose**: For data modeling.
- **Elasticsearch**: For advanced search.
- **JWT**: For user authentication.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/)
- [Elasticsearch 8](https://www.elastic.co/downloads/elasticsearch)

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/MoisesBreno770/deep-find-blog
   cd deep-find-blog
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure the environment:**

   Create a `.env` file in the root of the project and add the environment variables as per the model in the `env.example` file.

---

## 🚀 Running Elasticsearch 8

### 🖥️ Windows
1. Download the ZIP package from the official [Elasticsearch downloads page](https://www.elastic.co/downloads/elasticsearch).  
2. Extract it into a folder (e.g., `C:\elasticsearch`).  
3. Open **PowerShell** or **Command Prompt** and navigate to the `bin` folder:  
   ```powershell
   cd C:\elasticsearch\bin
   .\elasticsearch.bat
   ```
4. Elasticsearch will start and be available at:  
   `https://localhost:9200`

---

### 🐧 Linux
1. Download and extract the TAR package:  
   ```bash
   wget https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-8.15.0-linux-x86_64.tar.gz
   tar -xzf elasticsearch-8.15.0-linux-x86_64.tar.gz
   cd elasticsearch-8.15.0
   ```
2. Start Elasticsearch:  
   ```bash
   ./bin/elasticsearch
   ```
3. Access at:  
   `https://localhost:9200`

---

### 🍎 macOS (optional, for collaborators)
1. Install via Homebrew:  
   ```bash
   brew tap elastic/tap
   brew install elastic/tap/elasticsearch-full
   ```
2. Run:  
   ```bash
   elasticsearch
   ```
3. Available at:  
   `https://localhost:9200`

---

### ✅ Test the Installation
Run the following command in the terminal:  
```bash
curl https://localhost:9200
```
If everything is correct, you will see a JSON response with cluster information.

---

## Scripts

- **Start the server:**
  ```bash
  npm run dev
  ```

## Accessing the API

The API can be accessed locally at:

- **Base URL**: `http://localhost:3000`

Make sure the server is running before accessing the endpoints.

### Main Endpoints

- `POST users`: Registers a user.  
- `POST auth`: Logs in a user.  
- `GET users`: Lists all users.  
- `POST posts`: Registers a post.  
- `GET posts`: Lists all posts.  
- `GET posts/:id`: Returns a specific post.  
- `GET posts/search?query=Banco`: Returns posts matching a search query.  
- `POST posts/:postId/comments/`: Registers a comment on a specific post.  
- `GET posts/:postId/comments/`: Returns comments of a specific post.  
- `GET posts/:postId/comments/:commentId`: Returns a specific comment of a specific post. 

## Contribution

Feel free to open issues or pull requests.

## License

This project is licensed under the ISC License.
