


import React, { useState } from "react";
import "./App.css";





function App() {



  
  const [hotel, setHotel] = useState(0)

  const hotels = [
    {
      name: " Address Jabal Omar",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3yH7xCB3nouIliiC6dIoHJBJucVC80H8ukw&s",
      video: "https://youtu.be/APVliocMe1k",
      abzor: "  Address Jabal Omar — Makka shahridagi 5 yulduzli zamonaviy mehmonxona bo‘lib, Masjidul Haromga taxminan 5–7 daqiqa piyoda masofada joylashgan. Mehmonxonada qulay va zamonaviy xonalar, bepul Wi-Fi, konditsioner, televizor, xona xizmati (room service) mavjud. Ichida bir nechta restoran va kafe bo‘lib, ularda arab, turk va xalqaro halol taomlar, nonushta, tushlik va kechki ovqat beriladi. Shuningdek mehmonxonada sport zali (fitness), savdo do‘konlari, lobby lounge, konferensiya zallari, bagaj saqlash xizmati va aeroport transfer kabi xizmatlar ham mavjud. Bu mehmonxona Umra va Haj ziyoratchilari uchun juda qulay va zamonaviy sharoitlarga ega."
    },
    {
      name: "Al Ebaa Hotel",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB9cRvIheggIK5bMc6pp__5fcx-v9cdVYoEw&s",
      video: "https://youtu.be/KSwnjC8p7GE",
      abzor: "Al Ebaa Hotel (Makka) — bu Umra va Hajj ziyoratchilari uchun mo‘ljallangan zamonaviy mehmonxona bo‘lib, Makka shahrida Masjidul Haromdan taxminan 1–1.1 km (taxminan 10–15 daqiqa piyoda) uzoqlikda joylashgan. Mehmonxonada ziyoratchilar uchun qulay sharoitlar yaratilgan: restoran va kafe mavjud, u yerda halal xalqaro va arab taomlari beriladi. Mehmonxonada bepul Wi-Fi, 24 soat ishlaydigan resepsion, liftlar, xona xizmati (room service), bagaj saqlash, xavfsizlik xizmati, valyuta ayirboshlash, nogironlar uchun mos xonalar mavjud. Xonalar konditsioner, televizor, choy-kofe tayyorlash jihozlari, o‘tirish joyi, kiyim shkafi, dush va bepul gigiyena vositalari bilan jihozlangan. Mehmonxona hududida avtoturargoh (parking), sovg‘a do‘koni, masjid yoki namoz joyi ham bor. Turli turdagi xonalar mavjud: 2 kishilik, 3 kishilik, 4 kishilik va oilaviy xonalar. Mehmonxona Makkaning muhim joylariga yaqin: Zamzam qudug‘i, Safa va Marva tepaliklari, Jabal Nur kabi ziyorat joylariga oson borish mumkin. Shu sababli Al Ebaa Hotel Umra qilayotgan ziyoratchilar uchun qulay, o‘rtacha narxli va Haramga yaqin mehmonxonalardan biri hisoblanadi."
    },
    {
      name: "Akhyor Al Mahbas",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi9k8MbaIW7OncrAHLuK6_nlnyriE9mNwkLQ&s",
      video: "https://youtu.be/INsfoIsQjN8",
      abzor: "Akhyor Al Mahbas Hotel — Saudiya Arabistonining Makka (Makkah) shahrida joylashgan mehmonxona bo‘lib, Umra va Haj ziyoratchilari uchun mo‘ljallangan. Mehmonxona Al-Aziziyah (Al Mahbas) hududida, Masjidul Haromdan taxminan 2–3 km uzoqlikda joylashgan. Odatda ziyoratchilar uchun avtobus (shuttle) yoki transport xizmatlari orqali Haramga borish imkoniyati bo‘ladi. Mehmonxona qulay va o‘rtacha narxdagi ziyoratchi mehmonxonalardan biri hisoblanadi."
    },
    {
      name: "Snood Al Anan",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0bkVpVeT35lSXLDT9voVxOgcHI3BtT2Gdbg&s",
      video: "https://youtu.be/EFXVbVORpFc",
      abzor: "Snood Al Anan Hotel — bu Saudiya Arabistonining Makka (Makkah) shahrida joylashgan mehmonxona bo‘lib, asosan Umra va Haj ziyoratchilariga xizmat ko‘rsatish uchun mo‘ljallangan. Mehmonxona oddiy, qulay va nisbatan arzon bo‘lgani sababli ko‘plab sayyohlik kompaniyalari Umra paketlarida ushbu mehmonxonadan foydalanadi. U Makka markaziga yaqin hududda joylashgan va ziyoratchilar uchun kerakli asosiy sharoitlarni taqdim etadi."
    },
    {
      name: "Emaar Elite",
      img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/573196335.jpg?k=e3de7f525ec4862a31c9fc08a6a0d66a0afb62930176682446b58996e11a1840&o=",
      video: "https://youtu.be/Ag3PLJa4p0g",
      abzor: "Emaar Elite Hotel — Saudiya Arabistonining Makka shahrida joylashgan 3 yulduzli mehmonxona bo‘lib, asosan Umra va Hajj ziyoratchilari uchun mo‘ljallangan. U Makka markazidagi tarixiy hududda joylashgan va Masjid al-Haromga nisbatan yaqin hisoblanadi."
    }
  ]

  const [modalOpen, setModalOpen] = useState(false);
  const [activeHotel, setActiveHotel] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phone: "",
    date: "",
  });

  const TELEGRAM_BOT_TOKEN = "8703817684:AAE2iFM5FZgXTqdGJpOMpQiU_FIS4LvWDz0";
  const TELEGRAM_CHAT_ID = 7533925077;



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.surname || !formData.phone || !formData.date) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    const message = `📌 Yangi joy band qilindi!\n\nIsm: ${formData.name} ${formData.surname}\nTel: ${formData.phone}\nSanasi: ${formData.date}`;

    try {
      await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(message)}`
      );
      alert("Joy band qilindi!");
    } catch (error) {
      console.error("Xatolik:", error);
    }

    setModalOpen(false);
    setFormData({ name: "", surname: "", phone: "", date: "" });
  };

  return (
    <div className="container">
      <header>
        <div className="heder">
          <img
            src="https://www.safartravel.uz/images/tild3139-3839-4036-b135-643365626132__frame_167.png"
            alt=""
          />
          <h3>
            Ko'z izlagan, <br />
            yurak orzu qilgan sayohat!
          </h3>
        </div>
        <div className="hed">
          <img src="https://cdn-icons-png.flaticon.com/512/597/597359.png" alt="" />
          <h2>78 150 22 66</h2>
        </div>
      </header>

      <main>
        {/* FIRST SECTION */}
        <section className="heroSection">
          <div className="yozuv">
            <p>Ma'noli ziyorat va sayohat</p>
            <h1>
              Rasmiy <br /> litsenziyaga ega <br />
              <span>Umra safari</span>
            </h1>
            <p>Umraga borishni unutmang!</p>
            <button className="btn" onClick={() => setModalOpen(true)}>
              Joy band qilish
            </button>
          </div>
          <div className="img">
            <img
              src="https://st.muslim.uz/cache/4/9/5/d/6/495d6625c0e24e70aebc5acc653eba37a77d36e8.jpeg"
              alt=""
            />
          </div>
        </section>

        {/* IMAGE GRID */}
        <section className="aba">
          <h1>
            <span>9000</span> dan ortiq ziyorachilar biz bilan <span>umra amalini</span> bajarishdi
          </h1>
          <div className="img1">
            <img src="https://www.safartravel.uz/images/tild3632-6235-4431-b937-346434376237__1h.jpg" alt="" />
            <img src="https://www.safartravel.uz/images/tild3931-3166-4138-b731-616331336163__2h.jpg" alt="" />
            <img src="https://www.safartravel.uz/images/tild6265-3966-4533-a235-393533386266__12h.jpg" alt="" />
            <img src="https://www.safartravel.uz/images/tild3631-3966-4965-b936-663631333639__4h.jpg" alt="" />

          </div>
        </section>

        <section className="statistika">

          <h2>
            Sayohat yo‘nalishida <span>5 yillik</span><br />
            tajribaga ega mutaxassislar ko‘magi
          </h2>

          <div className="stats">

            <div className="stat-card">
              <h3>17+</h3>
              <p>Aviakompaniyalar bilan<br />17 yillik tajriba</p>
            </div>

            <div className="stat-card">
              <h3>9+</h3>
              <p>Turizm sohasida<br />9 yillik tajriba</p>
            </div>

            <div className="stat-card">
              <h3>3+</h3>
              <p>Safar Travel nomi bilan<br />3 yillik Umra ziyoratlari</p>
            </div>

            <div className="stat-card">
              <h3>50+</h3>
              <p>50 dan ortiq mehmonxonalar bilan hamkorlik</p>
            </div>

            <div className="stat-card">
              <h3>9000+</h3>
              <p>9000 dan ortiq mamnun mijozlar</p>
            </div>

            <div className="stat-card">
              <h3>15+</h3>
              <p>15 dan ortiq malakali ellikboshilar</p>
            </div>

          </div>

        </section>
        {/* CTA SECTION */}
        <section className="ap">
          <h1>
            Umra ziyorati odiy safar emas - bu ibodat! <br />
            Ibodatingizni ishonchli vakilar bilan <br />amalga oshiring
          </h1>
          <button className="btn" onClick={() => setModalOpen(true)}>
            Joy Band Qilish
          </button>
        </section>

        {/* MODAL */}
        {modalOpen && (
          <div className="modal">
            <div className="modalContent">
              <h2>Joy band qilish</h2>
              <input type="text" name="name" placeholder="Ism" value={formData.name} onChange={handleChange} />
              <input type="text" name="surname" placeholder="Familiya" value={formData.surname} onChange={handleChange} />
              <input type="tel" name="phone" placeholder="Telefon raqam" value={formData.phone} onChange={handleChange} />
              <input type="date" name="date" value={formData.date} onChange={handleChange} />
              <button className="submitBtn" onClick={handleSubmit}>Joy band qilish</button>
              <button className="closeBtn" onClick={() => setModalOpen(false)}>Bekor qilish</button>
            </div>
          </div>
        )}
        {/* XIZMATLAR VA LITSENZIYA SECTION */}
        <section className="services-section">
          <div className="services-header">
            <h2>O'zingiz va yaqinlaringiz uchun</h2>
            <h1 className="main-title">XAVFSIZ ZIYORAT VA SAYOHAT</h1>
          </div>

          <div className="services-grid">
            <div className="service-card bg-green-dark">
              <span className="check">✓</span>
              <p>Hujjatlar bilan ishlash</p>
            </div>
            <div className="service-card bg-blue">
              <span className="check">✓</span>
              <p>Ishonchli aviabilet</p>
            </div>
            <div className="service-card bg-blue-dark">
              <span className="check">✓</span>
              <p>Madina - Makka tezurar poezd xizmati</p>
            </div>
            <div className="service-card bg-sky">
              <span className="check">✓</span>
              <p>Komfort mehmonxonalar</p>
            </div>
            <div className="service-card bg-green-olive">
              <span className="check">✓</span>
              <p>Qo'shimcha sayohatlar</p>
            </div>
            <div className="service-card bg-blue-light">
              <span className="check">✓</span>
              <p>Malakali shifokorlar nazorati</p>
            </div>
          </div>

          <div className="official-license">
            <div className="license-text">
              <h3>Rasmiy Litsenziya</h3>
              <p>
                "Safar Biz Bilan Baxt" MChJ va O'zbekiston Respublikasi Din ishlari bo'yicha qo'mitasi
                tomonidan berilgan maxsus litsenziya asosida xizmat ko'rsatiladi.
              </p>
              <span className="date-badge">Berilgan sana: 21.11.2023</span>
            </div>
            <div className="license-doc">
              <img src="https://frankfurt.apollo.olxcdn.com/v1/files/pdp6lsodha9t3-UZ/image;s=713x1000" alt="" />
            </div>
          </div>
        </section>
        {/* ELLIKBOSHILAR SECTION */}
        <section className="guides-section">
          <div className="guides-header">
            <h2>Ma'naviy mazmunli safar,</h2>
            <h1 className="green-text">malakali ellikboshilar</h1>
          </div>

          <div className="guides-grid">
            {/* 1-Ustoz */}
            <div className="guide-card">
              <div className="guide-img-box">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv7HKJT4tDJrUtwj45IVTVLD3vHuHYK-v04g&s" alt="Zoirjon qori" />
              </div>
              <div className="guide-info">
                <h3>Zoirjon qori</h3>
                <p>5 yillik tajribaga ega ellikboshilardan biri. Ziyoratchilar har doim u kishining bilimlaridan mamnun holatda bo'lishadi.</p>
              </div>
            </div>

            {/* 2-Ustoz */}
            <div className="guide-card">
              <div className="guide-img-box">
                <img src="https://grandtalim.uz/backend/web/uploads/16324861279340.jpg" alt="Anvar Ahmad" />
              </div>
              <div className="guide-info">
                <h3>Anvar Ahmad</h3>
                <p>1999-yilda Misrdagi Al-Azhar universitetini tugatgan. 2002-2015-yillarda Shayx Muhammad Sodiq Muhammad Yusufdan saboq olib, bir necha ijozalar olgan.</p>
              </div>
            </div>

            {/* 3-Ustoz */}
            <div className="guide-card">
              <div className="guide-img-box">
                <img src="https://www.safartravel.uz/images/tild3266-6161-4064-a334-326632383331__imagezafarjon_1.png" alt="Tursunov Zafarjon" />
              </div>
              <div className="guide-info">
                <h3>Tursunov Zafarjon</h3>
                <p>Ko'kaldoshda o'qituvchi (2000-2004), O'zbekiston musulmonlari idorasida xalqaro aloqalar bo'limi boshlig'i bo'lib ishlagan (2006-2011).</p>
              </div>
            </div>

            {/* 4-Ustoz */}
            <div className="guide-card">
              <div className="guide-img-box">
                <img src="https://www.safartravel.uz/images/tild3535-6464-4139-a432-623638393238__imagejamoliddin_1.png" alt="G'ofurov Jamoliddin" />
              </div>
              <div className="guide-info">
                <h3>G'ofurov Jamoliddin</h3>
                <p>1999-2001-yillarda "Misr fan va ta'lim" markazida arab tili yo'nalishini tugatib, keyin bir yil Ma'hadda arab tilidan dars bergan.</p>
              </div>
            </div>
          </div>

          <div className="guides-footer">
            <h2>Ilmli insonlar bilan ziyorat va sayohat qiling!</h2>
            <button className="btn" onClick={() => setModalOpen(true)}>
              <span className="fingerprint-icon"></span> Joy band qilish
            </button>
          </div>
        </section>
        <section className="mehmonxona">

          <h1>Bizning Mehmonxonalar</h1>

          <div className="hotelButtons">

            <button onClick={() => setHotel(0)}>Address Jabal Omar</button>
            <button onClick={() => setHotel(1)}>Al Ebaa Hotel</button>
            <button onClick={() => setHotel(2)}>Akhyor Al Mahbas</button>
            <button onClick={() => setHotel(3)}>Snood Al Anan</button>
            <button onClick={() => setHotel(4)}>Emaar Elite</button>

          </div>

          <div className="hotelCard">

            <img src={hotels[hotel].img} alt="" />

            <h2>{hotels[hotel].name}</h2>

            <p>{hotels[hotel].abzor}</p>

            <button
              className="videoBtn"
              onClick={() => window.open(hotels[hotel].video)}
            >
              Mehmonxonani vidiosini korish
            </button>

          </div>

        </section>
        <section className="compare-section">

          <h1>
            Siz qanday sayohat qilishni xohlaysiz? <span>Tanlang</span>
          </h1>

          <div className="compare-container">

            <div className="compare-card red">

              <h3>Ishonchsiz, lisenziyasi yo'q tur firma bilan:</h3>

              <ul>
                <li>❌ Lisenziyasiz turfirma hajmiga tortilishi va sizni ziyoratga bora olmasligingiz mumkin</li>
                <li>❌ Arzon aviakompaniya reyslari kechikishi va sifatiz xizmat ko'rsatishi</li>
                <li>❌ Arzon transport sizni ziyorat vaqtida charchatadi</li>
                <li>❌ Mehmonxonalar Haram hududidan uzoq va vaqtni isrof qiladi</li>
                <li>❌ Firmalar pulingizni olib qolishi mumkin</li>
              </ul>

              <img src="https://www.safartravel.uz/images/tild3239-6132-4938-a237-656465663366__upset_man.png" alt="" />

            </div>


            <div className="compare-card green">

              <h3>Biz bilan ishonchli va xavfsiz ziyorat va sayohat</h3>

              <ul>
                <li>✔ Lisenziyamiz borligi tufayli siz davlat tomonidan qonuniy himoyalanasiz</li>
                <li>✔ Umra vizasi oddiy va tez beriladi</li>
                <li>✔ Ishonchli aviakompaniyalar bilan reyslar va sifatli xizmat</li>
                <li>✔ Mehmonxonalar Haram hududiga yaqin</li>
                <li>✔ Biz sizga rasmiy shartnoma beramiz</li>
              </ul>

              <img src="https://www.safartravel.uz/images/tild6332-6236-4236-a139-386230386135__happy_man.png" alt="" />

            </div>

          </div>

          <div className="compare-bottom">

            <p>Qaror qabul qilgan bo'lsangiz hozir <br />
              joyingizni band qilishingiz mumkin</p>

            <button
              className="compare-btn"
              onClick={() => setModalOpen(true)}
            >
              JOY BAND QILISH
            </button>

          </div>

        </section>
        <section className="umra-section">

          <h1>
            Umra ziyorati siz uchun! <br />
            <span>Agar...</span>
          </h1>

          <div className="umra-cards">

            <div className="umra-card">
              Sakinat va xotirjamlikni istasangiz
            </div>

            <div className="umra-card">
              Yangi maqsadlar va yo‘nalishlarni aniqlashni istasangiz
            </div>

            <div className="umra-card">
              Gunohlaringizni kechirilishini istasangiz
            </div>

            <div className="umra-card">
              Allohga yanada yaqin bo‘lishni istasangiz
            </div>

            <div className="umra-card">
              Ummatning birligini his qilishni xohlasangiz
            </div>

          </div>

        </section>
        <section className="services">

          <h2 className="bonus-title">
            Ziyoratchilarimiz uchun <span>bonuslar</span>
          </h2>

          <div className="bonus-cards">
            <div className="bonus-card green">
              <p>Nimcha va sumka</p>
              <img src="https://www.safartravel.uz/images/tild3531-6431-4766-b331-633339653763__image_2695.png" alt="" />
            </div>

            <div className="bonus-card blue">
              <p>5 litr Zamzam suvi</p>
              <img src="https://www.safartravel.uz/images/tild3766-3861-4434-a335-356135343932__water.png" alt="" />
            </div>

            <div className="bonus-card green">
              <p>Umra qo'llanma kitobchasi</p>
              <img src="https://www.safartravel.uz/images/tild3532-3736-4731-b561-306331656638__image_2696.png" alt="" />
            </div>
          </div>


          <h2 className="service-title">
            Sizga <span>taklif qiladigan</span> xizmatlarimiz
          </h2>


          <div className="service-grid">

            <div className="service-box"><span>1</span> Aviabilet</div>
            <div className="service-box"><span>2</span> Rasmiy viza</div>
            <div className="service-box"><span>3</span> Mehmonxona</div>
            <div className="service-box"><span>4</span> Transport</div>
            <div className="service-box"><span>5</span> Ovqatlanish</div>
            <div className="service-box"><span>6</span> Ellikboshi</div>
            <div className="service-box"><span>7</span> Ishchi guruh</div>
            <div className="service-box"><span>8</span> Shifokor</div>
            <div className="service-box"><span>9</span> Makka va Madinada ekskursiyalar</div>
            <div id="aba" className="service-box"><span>10</span> Tezyurar poyezd</div>

            <div id="aba" className="service-box gift">
              <img src="https://www.safartravel.uz/images/tild6235-6234-4536-a564-303932663734__image_2687.svg" alt="" />
              Bonuslar
            </div>

          </div>

        </section>
        <section className="prices">

          <h2 className="title">Siz uchun <span>3 xil tariflarimiz</span> mavjud:</h2>

          <div className="cards">

            {/* STANDART */}
            <div className="card standart">
              <h2>STANDART</h2>

              <ul>
                <li>Rasmiy Umra vizasi</li>
                <li>Toshkent → Jidda to'g'ridan-to'g'ri reys</li>
                <li>3 yulduzli mehmonxona</li>
                <li>Aeroportda kutib olish va transfer</li>
                <li>Madina → Makka avtobus</li>
                <li>Makkada mehmonxona → Haromga avtobus</li>
                <li>3 mahal milliy taomlar</li>
                <li>Malakali ellikboshilar</li>
                <li>Tajribali ishchi guruh</li>
                <li>Shifokorlar</li>
                <li>Qo'shimcha ekskursiyalar</li>
                <li>Nimcha, sumka va bejik</li>
                <li>5 litr Zamzam suvi</li>
              </ul>
              <div className="samalyot">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIv4GgMYhTAGbLs2HjowDo2_CXfgWp9LT_JQ&s" alt="" />
              </div>
              <div className="price">$1300 <span>dan boshlab</span></div>
            </div>


            {/* KOMFORT */}
            <div className="card komfort">

              <div className="badge">YAQEEN</div>

              <h2>KOMFORT</h2>

              <ul>
                <li>Rasmiy Umra vizasi</li>
                <li>Toshkent → Jidda to'g'ridan-to'g'ri reys</li>
                <li>4 yulduzli mehmonxonalar</li>
                <li>Aeroportda kutib olish va transfer</li>
                <li>Madina → Makka tezyurar poyezd</li>
                <li>Mehmonxonadan haram hududigacha piyoda borish (600m)</li>
                <li>Ovqatlanish uchun 2 mahal Shved stoli</li>
                <li>Malakali ellikboshilar</li>
                <li>Tajribali ishchi guruh</li>
                <li>Shifokorlar</li>
                <li>Qo'shimcha ekskursiyalar</li>
                <li>Nimcha, sumka va bejik</li>
                <li>5 litr Zamzam suvi</li>
              </ul>

              <div className="imgg">
                <img src="https://www.safartravel.uz/images/tild3831-6232-4262-a331-616461303238__poyezd.png" alt="poyezd" />
              </div>

              <div className="price">$1450 <span>dan boshlab</span></div>

            </div>


            {/* LUX */}
            <div className="card lux">

              <h2>LUX</h2>

              <ul>
                <li>Rasmiy Umra vizasi</li>
                <li>Toshkent → Jidda to'g'ridan-to'g'ri reys</li>
                <li>Makkada 5 yulduzli ADDRESS mehmonxonasi</li>
                <li>Aeroportda kutib olish va transfer</li>
                <li>Madina → Makka tezyurar poyezd</li>
                <li>Mehmonxonadan haram hududigacha piyoda borish (300m)</li>
                <li>Ovqatlanish uchun 2 mahal Shved stoli</li>
                <li>Malakali ellikboshilar</li>
                <li>Tajribali ishchi guruh</li>
                <li>Shifokorlar</li>
                <li>Qo'shimcha ekskursiyalar</li>
                <li>Nimcha, sumka va bejik</li>
                <li>5 litr Zamzam suvi</li>
              </ul>

              <div className="luz">
                <img src="https://www.safartravel.uz/images/tild3139-6363-4636-b236-646235653136__adress.png" alt="hotel" />
              </div>

              <div className="price">$1650 <span>dan boshlab</span></div>

            </div>

          </div>
 


          <div className="order">
          <button
              className="compare-btn"
              onClick={() => setModalOpen(true)}
            >
              JOY BAND QILISH
            </button>
          </div>

        </section>
        <section className="manzil">

          <div className="manzil-top">

            <div className="ofis-card">
              <h2>Ofisimiz manzili:</h2>

              <p>
                Toshkent shahri, Chilonzor tumani,<br />
                Bunyodkor ko‘chasi 2-uy
              </p>

              <p>
                Mo‘ljal: Novza masjidi ro‘parasida,<br />
                Trastbank yonida
              </p>

            </div>

            <div className="ofis-rasm">
              <img src="https://www.safartravel.uz/images/tild3039-3035-4538-a631-616366363161__telegram-cloud-photo.png" alt="ofis" />
            </div>

          </div>


          <div className="xarita">

            <iframe
              src="https://maps.google.com/maps?q=Tashkent%20Novza%20Masjid&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              loading="lazy"
            />

          </div>




        </section>

      </main>
      <footer className="footer">

        <div className="footer-left">

          <h2 className="logo">Safar <span>Travel</span></h2>

          <p>
            Rasmiy litsenziyaga ega Umra ziyorati<br />
            "SAFAR TIME EXCLUSIVE" MCHJ
          </p>

        </div>


        <div className="footer-right">

          <p className="telefon">📞 78 150 22 66</p>

          <div className="ijtimoiy">

            <a href="#">📸</a>
            <a href="#">✈️</a>
            <a href="#">▶</a>

          </div>

        </div>

      </footer>
    </div>
  );
}



export default App;