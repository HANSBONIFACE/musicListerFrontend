import { commonAPI } from "./commonAPI"
import { serverURL } from "./serverURL"

export const addSongsAPI =(reqBody)=>{
   return commonAPI('POST',`${serverURL}/allsongs`,reqBody)
};

export const addPlaylistAPI =(reqBody)=>{
   return commonAPI('POST',`${serverURL}/playlist`,reqBody)
};

export const getAllSongsAPI = () => {
  return commonAPI('GET', `${serverURL}/allsongs`, "");
};

export const getPlaylistAPI = () => {
  return commonAPI('GET', `${serverURL}/playlist`, "");
};

export const deletePlaylistAPI = (id) => {
  return commonAPI('DELETE', `${serverURL}/playlist/${id}`, {});
};

export const deleteSongAPI = (id) => {
  return commonAPI('DELETE', `${serverURL}/allsongs/${id}`, {});
};

export const getSongAPI = (id) => {
  return commonAPI('GET', `${serverURL}/allsongs/${id}`, {});
};

export const updateSongAPI =async (id, reqBody) => {
  return await commonAPI('PUT', `${serverURL}/allsongs/${id}`, reqBody)
}

export const deleteAllPlaylistAPI = async () => {
  const playlist = await commonAPI('GET', `${serverURL}/playlist/`, "");

  for (let item of playlist.data) {
    await commonAPI('DELETE', `${serverURL}/playlist/${item.id}`, {});
  }

  return { status: 200, message: "All playlist items deleted" };
};