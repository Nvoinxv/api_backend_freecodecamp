// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({ greeting: 'hello API' });
});


// === TULIS KODE KAMU DI BAWAH INI ===

// 1. Endpoint untuk parameter kosong (Mengembalikan waktu sekarang)
app.get("/api", (req, res) => {
  const now = new Date();
  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});

// 2. Endpoint dengan parameter tanggal / timestamp
app.get("/api/:date", (req, res) => {
  const dateParam = req.params.date;
  let date;

  // Jika input hanya berisi angka (Unix Timestamp), ubah ke Integer
  if (/^\d+$/.test(dateParam)) {
    date = new Date(parseInt(dateParam));
  } else {
    // Jika input berupa string tanggal biasa (misal: "2015-12-25")
    date = new Date(dateParam);
  }

  // Validasi apakah tanggalnya valid atau tidak
  if (date.toString() === "Invalid Date") {
    res.json({ error: "Invalid Date" });
  } else {
    res.json({
      unix: date.getTime(),
      utc: date.toUTCString()
    });
  }
});

// === TULIS KODE KAMU DI ATAS INI ===


// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});