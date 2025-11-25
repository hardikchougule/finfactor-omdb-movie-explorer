package com.movieexplorer.controller;

import org.springframework.web.bind.annotation.*;

import com.movieexplorer.dto.MovieDetails;
import com.movieexplorer.dto.SearchResponse;
import com.movieexplorer.service.MovieService;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @GetMapping("/health")
    public String health() {
        return "OK";
    }

    @GetMapping("/search")
    public SearchResponse search(@RequestParam("q") String q,
                                 @RequestParam(value = "page", defaultValue = "1") int page) {
        return movieService.searchMovies(q, page);
    }

    @GetMapping("/movie/{id}")
    public MovieDetails getMovie(@PathVariable("id") String id) {
        return movieService.getMovieDetails(id);
    }
}
