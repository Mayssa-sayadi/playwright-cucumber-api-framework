import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ApiClient } from '../../../src/core/apiClient';
import { AlbumsService } from '../../../src/services/albums/albums.service';

let albumsService: AlbumsService;

Given('the API client is ready for albums', async function () {
  this.api = await ApiClient.create();
  albumsService = new AlbumsService(this.api);
});

When('I request the album with id {string}', async function (postId: string) {
  this.response = await albumsService.getAlbumById(Number(postId));
  this.responseBody = await this.response.json();
});

Then('the respo status should be {int}', function (statusCode: number) {
  expect(this.response.status()).toBe(statusCode);
});

When("I request all albums", async function () {
  this.response = await albumsService.getAllAlbums();
  this.responseBody = await this.response.json();
});

When("I create a album", async function () {
  this.response = await albumsService.createAlbum({
    userId: 2,
    title: "My title",
  });
  this.responseBody = await this.response.json();
});