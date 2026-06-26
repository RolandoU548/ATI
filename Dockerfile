FROM ubuntu:latest

RUN apt-get update && apt-get install -y \
    apache2 \
    apache2-utils \
    ssl-cert \
    libapache2-mod-wsgi-py3 \
    python3 \
    python3-venv \
    python3-pip \
    git \
    && a2enmod wsgi \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /home/apps/web_cache_pty && \
    python3 -m venv /home/apps/web_cache_pty/web_cache_pty_env && \
    /home/apps/web_cache_pty/web_cache_pty_env/bin/pip install beaker-py

RUN cat <<EOF > /etc/apache2/conf-available/mod-wsgi.conf
<Directory /var/www/html>
    DirectoryIndex disabled
    Require all granted
</Directory>

WSGIDaemonProcess ati_app python-home=/home/apps/web_cache_pty/web_cache_pty_env
WSGIProcessGroup ati_app

WSGIScriptAlias /ATI /var/www/html/app.py
EOF

RUN a2enconf mod-wsgi

WORKDIR /var/www/html/

COPY ./14444733 ./14444733/
COPY ./26111803 ./26111803/
COPY ./27279497 ./27279497/
COPY ./27377595 ./27377595/
COPY ./27531458 ./27531458/
COPY ./27663696 ./27663696/
COPY ./28309661 ./28309661/
COPY ./29765263 ./29765263/
COPY ./29922041 ./29922041/
COPY ./30326271 ./30326271/
COPY ./30370544 ./30370544/
COPY ./30371074 ./30371074/
COPY ./30722334 ./30722334/
COPY ./30871641 ./30871641/
COPY ./31404213 ./31404213/
COPY ./31532714 ./31532714/
COPY ./32412330 ./32412330/
COPY ./conf ./conf/
COPY ./css ./css/
COPY ./data ./data/
COPY ./docs ./docs/
COPY ./icon ./icon/
COPY ./js ./js/

COPY ./app.py ./app.py
COPY ./index.html ./index.html
COPY ./profile.html ./profile.html

EXPOSE 80
CMD ["apachectl", "-D","FOREGROUND"]