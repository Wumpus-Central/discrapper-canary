var n = r(521033),
    i = r(755311),
    a = r(783773);
e.exports = n
    ? function (e) {
          return n(e);
      }
    : i
      ? function (e) {
            if (!e || ("object" != typeof e && "function" != typeof e)) throw TypeError("getProto: not an object");
            return i(e);
        }
      : a
        ? function (e) {
              return a(e);
          }
        : null;
