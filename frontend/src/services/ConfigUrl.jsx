const configUrl = {
  protocol: import.meta.env.VITE_API_PROTOCOL || "http",
  ip: import.meta.env.VITE_API_HOST || "localhost:3333",
};

export default configUrl;