package com.movieexplorer.dto;

import java.util.Map;

public class MovieDetails {

    private Map<String, Object> data;

    public MovieDetails() {}

    public MovieDetails(Map<String, Object> data) {
        this.data = data;
    }

    public Map<String, Object> getData() {
        return data;
    }

    public void setData(Map<String, Object> data) {
        this.data = data;
    }
}
