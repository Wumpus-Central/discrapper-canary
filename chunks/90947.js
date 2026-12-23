(n.d(t, { oG: () => a.o, uW: () => f, JP: () => a.J, L0: () => r.L0, S6: () => r.S6, VG: () => I, z: () => r.z }),
    n(108089));
var i,
    r = n(465453);
n(779300);
var a = n(398251),
    s = n(166295),
    l = n(598748),
    o = n(894279),
    d = n(500620);
let u = s.Ikc({ value_type: s.k5n(d.o), presentation_type: s.k5n(o.P), value: s.YjP() }),
    c = s.Ikc({ value_type: s.k5n(d.o), presentation_type: s.k5n(o.P), value: s.YjP(), fallback: u.nullish() }),
    _ = s.Ikc({ fields: s.jgl(s.YjP(), c) }),
    E = s.Ikc({ layout: s.YjP(), components: s.jgl(s.YjP(), _) }),
    f = s.jgl(s.k5n(l.m), E);
var A = (((i = {})[(i.STRING = 1)] = "STRING"), (i[(i.NUMBER = 2)] = "NUMBER"), (i[(i.MEDIA = 3)] = "MEDIA"), i);
function h(e) {
    return null != e.width && e.width > 0 && null != e.height && e.height > 0;
}
function I(e) {
    let t;
    return null == e
        ? {}
        : {
              ...((t = {}), null != e.username && (t.username = { type: a.o.STRING, value: e.username }), t),
              ...(function (e) {
                  let t = e.data?.primary,
                      n = {};
                  if (null == t) return n;
                  for (let [e, i] of Object.entries(t))
                      if ("string" == typeof i) n[e] = { type: a.o.STRING, value: i };
                      else if ("number" == typeof i) n[e] = { type: a.o.NUMBER, value: i };
                      else if ("object" == typeof i && "url" in i && "proxy_url" in i && "loading_state" in i) {
                          if (!h(i)) continue;
                          n[e] = { type: a.o.MEDIA, media: { url: i.proxy_url, width: i.width, height: i.height } };
                      }
                  return n;
              })(e),
              ...(function (e) {
                  let t = e.data?.dynamic,
                      n = {};
                  if (null == t) return n;
                  for (let e of t)
                      if (e.type === A.STRING) n[e.name] = { type: a.o.STRING, value: e.value };
                      else if (e.type === A.NUMBER) n[e.name] = { type: a.o.NUMBER, value: e.value };
                      else if (e.type === A.MEDIA) {
                          if (!h(e.value)) continue;
                          n[e.name] = {
                              type: a.o.MEDIA,
                              media: { url: e.value.proxy_url, width: e.value.width, height: e.value.height },
                          };
                      }
                  return n;
              })(e),
          };
}
