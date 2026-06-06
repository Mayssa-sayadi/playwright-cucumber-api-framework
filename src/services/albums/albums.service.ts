import { BaseService } from '../../core/baseService';
import { Endpoints } from '../../config/endpoints';
import { Logger } from '../../utils/logger';

export class AlbumsService extends BaseService {
  getAllAlbums() {
    return this.get(Endpoints.albums);
  }

  getAlbumById(id: number) {
  Logger.step(`Calling GET /albums/${id}`);
  return this.get(`${Endpoints.albums}/${id}`);
}

  createAlbum(payload: object) {
    return this.post(Endpoints.albums, payload);
  }
}
