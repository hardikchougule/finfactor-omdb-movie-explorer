package com.movieexplorer.service;

import com.movieexplorer.dto.MovieDetails;
import com.movieexplorer.dto.SearchResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class MovieService {

    @Value("${omdb.api.key}")
    private String apiKey;

    @Value("${omdb.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @Cacheable(value = "search", key = "#query + ':' + #page")
    public SearchResponse searchMovies(String query, int page) {

        String url = apiUrl + "?apikey=" + apiKey + "&s=" + query + "&page=" + page;

        Map response = restTemplate.getForObject(url, Map.class);

        if (response == null || response.containsKey("Error")) {
            return new SearchResponse(null, 0, page);
        }

        List<Map<String, Object>> results = (List<Map<String, Object>>) response.get("Search");
        int total = Integer.parseInt((String) response.getOrDefault("totalResults", "0"));

        return new SearchResponse(results, total, page);
    }

    @Cacheable(value = "movie", key = "#id")
    public MovieDetails getMovieDetails(String id) {
        String url = apiUrl + "?apikey=" + apiKey + "&i=" + id + "&plot=full";
        Map response = restTemplate.getForObject(url, Map.class);
        return new MovieDetails(response);
    }
}
