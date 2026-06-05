@smoke
Feature: Posts API

Background:
  Given the API client is ready

Scenario Outline: Get post by id
  When I request the post with id "<id>"
  Then the response status should be 200

Examples:
  | id |
  | 1  |
  | 2  |

Scenario: Get All Posts
  When I request all posts
  Then the response status should be 200

Scenario: Create a Post
  When I create a post
  Then the response status should be 201