import axios from 'axios';

const api = axios.create(
    {
        baseURL: 'http://localhost:3000/api',
        headers: {"Content-type": "application/json; charset=UTF-8"},
    }
)

async function get(endpoint) {
    try {
        const res = await api.get(endpoint);
        return res.data;
    } catch (error) {
        console.log('List error: ', error);
        return [];
    }
    
}
async function post(endpoint, body) {
    try {
      const res = await api.post(endpoint, body)
      return res.data;
    } catch (error) {
      console.log('Post error:', error);
    }
}
async function del(endpoint, id) {
    try {
      const res = await api.delete(`${endpoint}/${id}`)
      return res.data;
    } catch (error) {
      console.log('Post error:', error);
    }
}
async function update(endpoint, id, body) {
  try {
    const res = await api.put(`${endpoint}/${id}`, body);
    return res.data;
  } catch (error) {
    console.log( 'Update error:', error);    
  }
}
async function getById(endpoint, id) {
  try {
    const res = await api.get(`${endpoint}/${id}`);
    return res.data;
  } catch (error) {
    console.log(`Get by ID error: ${error}`);
    return null;
  }
}
export default {
    get,
    post,
    del,
    update,
    getById
}

