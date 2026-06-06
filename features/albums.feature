@smoke @regression
Feature: Albums API

Background:
  Given the API client is ready for albums

Scenario Outline: Get Album by id
  When I request the album with id "<id>"
  Then the respo status should be 200

Examples:
  | id |
  | 1  |
  | 2  |

Scenario: Get All Albums
  When I request all albums
  Then the respo status should be 200

Scenario: Create a Album
  When I create a album
  Then the respo status should be 201