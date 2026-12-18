FROM busybox:1.37.0
WORKDIR /site
COPY index.html style.css app.mjs gates.mjs ./
COPY httpd.conf /etc/freight-httpd.conf
USER 65534:65534
EXPOSE 8080
CMD ["httpd", "-f", "-p", "8080", "-h", "/site", "-c", "/etc/freight-httpd.conf"]
