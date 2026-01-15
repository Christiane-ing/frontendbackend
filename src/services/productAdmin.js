import API from './api';

export default {
  all() {
    return API.get('/products');
  },
  find(id) {
    return API.get(`/products/${id}`);
  },
  create(data) {
    return API.post('/products', data, {
      headers: { "Content-Type": "multipart/form-data" }
    });
  },
  update(id, data) {
    return API.post(`/products/${id}?_method=PUT`, data, {
      headers: { "Content-Type": "multipart/form-data" }
    });
  },
  delete(id) {
    return API.delete(`/products/${id}`);
  },
};
