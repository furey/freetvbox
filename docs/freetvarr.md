---
title: Use with Freetvarr
description: Let Freetvarr on your home server use Freetvbox as its tuner and recorder.
---

# Use with Freetvarr

<FreetvarrDemo />

[Freetvarr](https://github.com/furey/freetvarr) is my other TV project. It runs on a home server such as a NAS, puts your recordings in a media library for Plex, Jellyfin or Kodi, and lets you watch live TV in any browser.

Freetvarr normally needs its own TV tuner, but it can use the tuners and recorder in your Freetvbox, so there's nothing extra to buy. The box works the same as before, and you don't need Freetvarr to use it.

Once it's set up, the box doesn't need a TV attached. If you do watch on the TV as well, the TV and Freetvarr share the four tuners.

## Connect it

First, turn on a login for Freetvarr on the box:

1. On the TV, open Settings › Recordings › Share recordings and live TV › Let other apps use recordings, and choose On. In the web app, it's in Settings › Recordings.
2. Write down the address, username and password.

Then type those into Freetvarr. If you're setting it up for the first time:

1. In the **TVHeadend** step, type the box's address, such as `http://192.168.1.23:9981`, in **TVHeadend address**. Replace anything that's already there.
2. Type the username and password, then press **Save and next**.
3. Press **Next** in the **Channels** and **Guide** steps, because the box looks after those.
4. Carry on with the rest of the steps as usual.

If you already use Freetvarr, open Settings › SYSTEM › TVHeadend and change the **TVHeadend URL**, **Username** and **Password**. Press **Test connection**, then **Save settings**. Freetvarr stops using its old tuner.

The login only works on your home network, not through [Away from home](/away-from-home). It can play everything on the box, even what your [parental controls](/parental-controls) block, so keep it to yourself. To change the password, press Yellow ● on that page, then update it in Freetvarr.

## Recordings in your media library {#recordings-folder}

Recordings stay on the box's hard drive, and Freetvarr can play them from there (version 3.13.0 or later). It needs its own copy to add them to Plex or another library, or to cut out the ads.

You can copy them to the server on a schedule with `rsync` and [SSH access](/developer-mode). This is currently untested.

1. Turn on SSH access, and add the SSH key of your server.
2. Install `rsync` on the box, once:

   ```sh
   ssh root@<box-address> apk add rsync
   ```

3. Run this on the server every hour or so, for example with `cron`. It copies into the `recordings` folder inside Freetvarr's data folder, which is `./data` unless you changed `DATA_PATH` in Freetvarr's `.env` file:

   ```sh
   rsync -a root@<box-address>:/recordings/ /path/to/freetvarr/data/recordings/
   ```

Freetvarr already looks there, so there's nothing else to set up.

The originals stay on the box, so delete them there when you need the space.

## Stop using it

1. In Freetvarr, open Settings › SYSTEM › TVHeadend and put your old TVHeadend details back.
2. On the TV, open Let other apps use recordings again and choose Off. This deletes the login.

Anything already in your media library stays there.
