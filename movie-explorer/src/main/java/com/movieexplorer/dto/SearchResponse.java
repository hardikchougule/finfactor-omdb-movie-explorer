package com.movieexplorer.dto;

import java.util.List;
import java.util.Map;

public class SearchResponse {

    private List<Map<String, Object>> results;
    private int totalResults;
    private int page;

    public SearchResponse() {}

    public SearchResponse(List<Map<String, Object>> results, int totalResults, int page) {
        this.results = results;
        this.totalResults = totalResults;
        this.page = page;
    }

    public List<Map<String, Object>> getResults() {
        return results;
    }

    public void setResults(List<Map<String, Object>> results) {
        this.results = results;
    }

    public int getTotalResults() {
        return totalResults;
    }

    public void setTotalResults(int totalResults) {
        this.totalResults = totalResults;
    }

    public int getPage() {
        return page;
    }

    public void setPage(int page) {
        this.page = page;
    }
}
