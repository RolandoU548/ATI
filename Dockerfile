FROM ubuntu:latest

RUN apt-get update && apt-get install -y apache2

COPY ./14444733 /var/www/html/14444733/
COPY ./26111803 /var/www/html/26111803/
COPY ./27279497 /var/www/html/27279497/
COPY ./27377595 /var/www/html/27377595/
COPY ./27531458 /var/www/html/27531458/
COPY ./27663696 /var/www/html/27663696/
COPY ./28309661 /var/www/html/28309661/
COPY ./29765263 /var/www/html/29765263/
COPY ./29922041 /var/www/html/29922041/
COPY ./30326271 /var/www/html/30326271/
COPY ./30370544 /var/www/html/30370544/
COPY ./30371074 /var/www/html/30371074/
COPY ./30722334 /var/www/html/30722334/
COPY ./30871641 /var/www/html/30871641/
COPY ./31404213 /var/www/html/31404213/
COPY ./31532714 /var/www/html/31532714/
COPY ./32412330 /var/www/html/32412330/
COPY ./conf /var/www/html/conf/
COPY ./css /var/www/html/css/
COPY ./data /var/www/html/data/
COPY ./docs /var/www/html/docs/
COPY ./icon /var/www/html/icon/
COPY ./js /var/www/html/js/
COPY ./index.html /var/www/html/index.html
COPY ./profile.html /var/www/html/profile.html
EXPOSE 80
CMD ["apachectl", "-D", "FOREGROUND"]
