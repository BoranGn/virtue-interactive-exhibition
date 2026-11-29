import {defineConfig} from "vite";

export default defineConfig({

    server: {
        allowedHosts: [
            'footwear-connector-terry-diamond.trycloudflare.com'
        ],
        proxy: {
            "/api": {
                target: "http://10.34.64.208:7070",
                changeOrigin: true
            },
            "/media": {
                target: "http://10.34.64.208:9090",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/media/, "")
            }
        }
    }

});