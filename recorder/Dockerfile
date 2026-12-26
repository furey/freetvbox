FROM alpine:3.25@sha256:deacde40308b959536d03736c06b3d40e090189155a25fe244ec5c606cf9dc2e
RUN apk add --no-cache alpine-sdk bash bsd-compat-headers cmake coreutils ffmpeg-dev findutils gettext-dev git gnu-libiconv-dev libdvbcsa-dev libvpx-dev linux-headers openssl-dev opus-dev python3 uriparser-dev wget x264-dev x265-dev zlib-dev
RUN adduser -D builder && addgroup builder abuild && addgroup -S tvheadend 2>/dev/null; adduser -S -G video tvheadend 2>/dev/null; true
