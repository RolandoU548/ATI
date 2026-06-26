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

RUN rm -rf /var/www/html/* && \
    git clone -b reto-7 https://github.com/RolandoU548/ATI.git .

EXPOSE 80
CMD ["apachectl", "-D","FOREGROUND"]