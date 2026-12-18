n.d(t, { oG: () => s.o, uW: () => A, JP: () => s.J, eK: () => r.e, eq: () => a.eq, Hx: () => a.Hx, VG: () => p });
var i,
    r = n(108089),
    a = n(779300),
    s = n(398251),
    l = n(166295),
    o = n(598748),
    d = n(894279),
    c = n(500620);
let u = l.Ikc({ value_type: l.k5n(c.o), presentation_type: l.k5n(d.P), value: l.YjP() }),
    _ = l.Ikc({ value_type: l.k5n(c.o), presentation_type: l.k5n(d.P), value: l.YjP(), fallback: u.nullish() }),
    E = l.Ikc({ fields: l.jgl(l.YjP(), _) }),
    f = l.Ikc({ layout: l.YjP(), components: l.jgl(l.YjP(), E) }),
    A = l.jgl(l.k5n(o.m), f);
var h = (((i = {})[(i.STRING = 1)] = "STRING"), (i[(i.NUMBER = 2)] = "NUMBER"), (i[(i.MEDIA = 3)] = "MEDIA"), i);
function I(e) {
    return null != e.width && e.width > 0 && null != e.height && e.height > 0;
}
function p(e) {
    let t;
    return null == e
        ? {}
        : {
              ...((t = {}), null != e.username && (t.username = { type: s.o.STRING, value: e.username }), t),
              ...(function (e) {
                  let t = e.data?.primary,
                      n = {};
                  if (null == t) return n;
                  for (let [e, i] of Object.entries(t))
                      if ("string" == typeof i) n[e] = { type: s.o.STRING, value: i };
                      else if ("number" == typeof i) n[e] = { type: s.o.NUMBER, value: i };
                      else if ("object" == typeof i && "url" in i && "proxy_url" in i && "loading_state" in i) {
                          if (!I(i)) continue;
                          n[e] = { type: s.o.MEDIA, media: { url: i.proxy_url, width: i.width, height: i.height } };
                      }
                  return n;
              })(e),
              ...(function (e) {
                  let t = e.data?.dynamic,
                      n = {};
                  if (null == t) return n;
                  for (let e of t)
                      if (e.type === h.STRING) n[e.name] = { type: s.o.STRING, value: e.value };
                      else if (e.type === h.NUMBER) n[e.name] = { type: s.o.NUMBER, value: e.value };
                      else if (e.type === h.MEDIA) {
                          if (!I(e.value)) continue;
                          n[e.name] = {
                              type: s.o.MEDIA,
                              media: { url: e.value.proxy_url, width: e.value.width, height: e.value.height },
                          };
                      }
                  return n;
              })(e),
          };
}
