(n.d(t, { oG: () => s.o, uW: () => h, VG: () => j }), n(108089), n(779300));
var l,
    s = n(398251),
    a = n(166295),
    i = n(598748),
    r = n(894279),
    o = n(500620);
let c = a.Ikc({ value_type: a.k5n(o.o), presentation_type: a.k5n(r.P), value: a.YjP() }),
    u = a.Ikc({ value_type: a.k5n(o.o), presentation_type: a.k5n(r.P), value: a.YjP(), fallback: c.nullish() }),
    d = a.Ikc({ fields: a.jgl(a.YjP(), u) }),
    m = a.Ikc({ layout: a.YjP(), components: a.jgl(a.YjP(), d) }),
    h = a.jgl(a.k5n(i.m), m);
var x = (((l = {})[(l.STRING = 1)] = "STRING"), (l[(l.NUMBER = 2)] = "NUMBER"), (l[(l.MEDIA = 3)] = "MEDIA"), l);
function p(e) {
    return null != e.width && e.width > 0 && null != e.height && e.height > 0;
}
function j(e) {
    let t;
    return null == e
        ? {}
        : {
              ...((t = {}), null != e.username && (t.username = { type: s.o.STRING, value: e.username }), t),
              ...(function (e) {
                  let t = e.data?.primary,
                      n = {};
                  if (null == t) return n;
                  for (let [e, l] of Object.entries(t))
                      if ("string" == typeof l) n[e] = { type: s.o.STRING, value: l };
                      else if ("number" == typeof l) n[e] = { type: s.o.NUMBER, value: l };
                      else if ("object" == typeof l && "url" in l && "proxy_url" in l && "loading_state" in l) {
                          if (!p(l)) continue;
                          n[e] = { type: s.o.MEDIA, media: { url: l.proxy_url, width: l.width, height: l.height } };
                      }
                  return n;
              })(e),
              ...(function (e) {
                  let t = e.data?.dynamic,
                      n = {};
                  if (null == t) return n;
                  for (let e of t)
                      if (e.type === x.STRING) n[e.name] = { type: s.o.STRING, value: e.value };
                      else if (e.type === x.NUMBER) n[e.name] = { type: s.o.NUMBER, value: e.value };
                      else if (e.type === x.MEDIA) {
                          if (!p(e.value)) continue;
                          n[e.name] = {
                              type: s.o.MEDIA,
                              media: { url: e.value.proxy_url, width: e.value.width, height: e.value.height },
                          };
                      }
                  return n;
              })(e),
          };
}
