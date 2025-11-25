# finfactor-omdb-movie-explorer

#IMP:--------->
# Add API Key
Create file:
src/main/resources/application-secret.properties

Add:
omdb.api.key=YOUR_OMDB_API_KEY

Without this code will not work.
----------------->

##Technologies Used

### Backend
- Java 17+
- Spring Boot
- Caffeine Cache
- RestTemplate
- Maven

### Frontend
- React (Vite)
- Tailwind CSS v4
- Axios
- React Router DOM

- ### Key Backend Features:
- Fetches data from **OMDB API**
  - **Caffeine Cache** used for:
  - search results  
  - movie details  
-  Cache expiry: **1 hour**
- Cache max size: **500 items**
-  API key stored securely in `application-secret.properties`
-  Clean and layered structure (Controller → Service → DTO)

-  A full-stack movie search application built using **Spring Boot (Java)** for the backend and **React + Tailwind CSS** for the frontend.  
It connects to the **OMDB API** to fetch movie details, supports caching, and provides a smooth and responsive UI.
