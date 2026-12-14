var r = e(77729),
    t = e(97770),
    l = e(24898),
    n = e(723702),
    p = e(856383),
    o = e(998218),
    c = e(734066),
    s = e(696016),
    u = e(264572).hp;
e.d(
    i,
    {},
    {
        b: function (a) {
            return (0, n.uF)() &&
                (0, c.ri)(l.Ay) &&
                null != r.A.clips.writeTempClip &&
                null != r.A.clips.readTempClip &&
                null != r.A.clips.deleteTempClip
                ? (async function (a) {
                      try {
                          let { default: i } = await e.e(940819).then(e.bind(e, 615710)),
                              l = await i(a),
                              n = (0, t.A)(o.A.toURLSafe(a)?.pathname.split("/").pop() ?? ""),
                              p = await r.A.fileManager.saveWithDialog2(
                                  u.from(await l.arrayBuffer()),
                                  "" !== n ? n : "clip.mp4",
                              );
                          if (null == p) throw Error("The save dialog returned no result");
                      } catch (i) {
                          (s.GU.error("Downloading a watermarked clip failed; downloading it as is", i),
                              p.A.captureException(i instanceof Error ? i : Error(String(i))),
                              window.open(a, "_blank"));
                      }
                  })(a)
                : null;
        },
    },
);
