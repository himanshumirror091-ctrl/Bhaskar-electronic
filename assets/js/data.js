/* ==========================================================================
   BHASKAR ELECTRONICS — Structured Bilingual Content & Diagnostics Data
   ========================================================================== */

const BHASKAR_CONFIG = {
  businessName: "BHASKAR ELECTRONICS",
  businessNameHi: "भास्कर इलेक्ट्रॉनिक्स",
  ownerName: "Virendra Bhaskar",
  primaryPhone: "8120914422",
  secondaryPhone: "7024489915",
  whatsappNumber: "918120914422",
  email: "Bhaskarviru27@gmail.com",
  address: "Main Road, Jhuniapara, In Front of Gayatri Mandir, Near HDFC Bank, District Kanker, Chhattisgarh – 494334.",
  addressHi: "मेन रोड, झुनियापारा, गायत्री मंदिर के सामने, HDFC बैंक के पास, जिला कांकेर, छत्तीसगढ़ – 494334।",
  taglineHi: "हमारे यहाँ बॉन्डिंग मशीन से LED TV के डिस्प्ले रिपेयर किया जाता है।",
  mapQuery: "Jhuniapara Gayatri Mandir HDFC Bank Kanker Chhattisgarh 494334"
};

const TV_BRANDS = [
  "SAMSUNG", "LG", "SONY", "MI / XIAOMI", "ONEPLUS", "TCL",
  "PANASONIC", "VU TV", "PHILIPS", "HAIER", "THOMSON",
  "REALME", "KODAK", "VIDEOCON", "MICROMAX", "BPL", "SANSUI"
];

const SERVICES_DATA = [
  {
    id: "panel-bonding",
    num: "01",
    category: "panel",
    flagship: true,
    badgeEn: "FLAGSHIP LAB",
    badgeHi: "स्पेशल लैब",
    image: "assets/images/owner-bonding-work.jpg",
    icon: "chip",
    titleEn: "Panel Bonding (COF / TAB)",
    titleHi: "पैनल बॉन्डिंग (COF / TAB)",
    shortEn: "Fixes vertical/horizontal color lines & blank screen bands using our ACF Bonding Machine — saves full display replacement cost.",
    shortHi: "खड़ी/आड़ी लाइनें और ब्लैंक स्क्रीन पट्टी को ACF बॉन्डिंग मशीन से ठीक करें — नया डिस्प्ले बदलने के बड़े खर्च से बचें।",
    descEn: "Instead of forcing an expensive full display replacement, our in-house optical ACF bonding machine re-bonds damaged COF/TAB flex ribbons directly onto the glass LCD/LED panel with micron accuracy.",
    descHi: "पूरा डिस्प्ले बदलने के भारी खर्च से बचें। हमारी इन-हाउस ऑप्टिकल ACF बॉन्डिंग मशीन से डैमेज COF/TAB रिबन को सीधे ग्लास पैनल पर माइक्रोन सटीकता के साथ रि-बॉन्ड किया जाता है।",
    fixes: ["Vertical Color Lines", "Horizontal Flicker Bands", "Half Screen Black/White", "No Display / Dim Columns", "Water/Moisture COF Corrosion"],
    fixesHi: ["स्क्रीन पर खड़ी रंगीन लाइनें", "आड़ी हिलती हुई पट्टियाँ", "आधी स्क्रीन काली या सफेद", "नमी से COF रिबन खराबी"],
    turnaroundEn: "Same Day – 2 Days",
    turnaroundHi: "उसी दिन – 2 दिन"
  },
  {
    id: "led-lcd-tv",
    num: "02",
    category: "tv",
    flagship: false,
    badgeEn: "MOST POPULAR",
    badgeHi: "लोकप्रिय सेवा",
    image: "assets/images/real-tv-screen.jpg",
    icon: "tv",
    titleEn: "LED / LCD TV Repairing",
    titleHi: "LED / LCD TV रिपेयरिंग",
    shortEn: "Complete component-level servicing for all sizes (24\" to 85\"+) and all major Indian & global TV brands.",
    shortHi: "सभी साइज (24\" से 85\"+) और सभी प्रमुख ब्रांड्स के LED/LCD टीवी की कम्प्लीट रिपेयरिंग।",
    descEn: "From backlight strip replacement and sound failure to color distortion and standby issues, every TV undergoes thorough voltage and thermal testing before delivery.",
    descHi: "बैकलिट स्ट्रिप, साउंड समस्या, कलर डिस्टॉर्शन से लेकर स्टैंडबाय प्रॉब्लम तक, हर टीवी को डिलीवरी से पहले पूरी तरह टेस्ट किया जाता है।",
    fixes: ["Sound OK / No Picture", "Blue or Purple Screen Tint", "TV Restarting Loop", "No Audio / Distorted Sound", "Dead TV Diagnostics"],
    fixesHi: ["आवाज़ है पर चित्र नहीं", "स्क्रीन नीली या धुंधली दिखना", "टीवी बार-बार बंद-चालू होना", "आवाज़ न आना या फटना"],
    turnaroundEn: "Same Day – 24 Hrs",
    turnaroundHi: "उसी दिन – 24 घंटे"
  },
  {
    id: "power-supply",
    num: "03",
    category: "board",
    flagship: false,
    badgeEn: "HIGH VOLTAGE",
    badgeHi: "पावर लैब",
    image: "assets/images/real-power-supply.jpg",
    icon: "bolt",
    titleEn: "Power Supply Repair",
    titleHi: "पावर सप्लाई रिपेयर",
    shortEn: "Expert SMPS board repair for dead TVs, voltage surge damage, blown MOSFETs, capacitors & standby faults.",
    shortHi: "डेड टीवी, वोल्टेज सर्ज, MOSFET, कैपेसिटर और स्टैंडबाय फॉल्ट के लिए एक्सपर्ट SMPS रिपेयर।",
    descEn: "Voltage fluctuations and lightning surges frequently damage SMPS power boards. We restore original-spec capacitors, diodes, optocouplers, and backlight driver ICs.",
    descHi: "वोल्टेज उतार-चढ़ाव या बिजली गिरने से खराब हुई SMPS पावर सप्लाई को ओरिजिनल क्वालिटी पार्ट्स से रिस्टोर किया जाता है।",
    fixes: ["Complete Dead / No Red Light", "Blinking Standby LED", "Lightning / Surge Damage", "Burning Smell / Fuse Blown", "Backlight Voltage Drop"],
    fixesHi: ["टीवी पूरी तरह बंद / लाल लाइट नहीं", "स्टैंडबाय लाइट ब्लिंक करना", "बिजली / हाई वोल्टेज से खराबी", "फ्यूज़ या कैपेसिटर जलना"],
    turnaroundEn: "Same Day",
    turnaroundHi: "उसी दिन"
  },
  {
    id: "motherboard-repair",
    num: "04",
    category: "board",
    flagship: false,
    badgeEn: "CHIP LEVEL",
    badgeHi: "चिप लेवल",
    image: "assets/images/real-motherboard.jpg",
    icon: "cpu",
    titleEn: "Motherboard Repair",
    titleHi: "मदरबोर्ड रिपेयर",
    shortEn: "Micro-soldering, BGA/processor IC servicing, HDMI/USB port replacement & mainboard short-circuit fixes.",
    shortHi: "माइक्रो-सोल्डरिंग, प्रोसेसर IC, HDMI/USB पोर्ट और मेनबोर्ड शॉर्ट-सर्किट रिपेयर।",
    descEn: "Our chip-level electronics bench repairs complex TV mainboards, regulators, eMMC chips, audio amplifiers, and damaged HDMI/AV connectors — saving huge board replacement costs.",
    descHi: "चिप-लेवल बेंच पर जटिल टीवी मदरबोर्ड, रेगुलेटर, eMMC चिप, ऑडियो IC और HDMI पोर्ट की सटीक रिपेयर की जाती है।",
    fixes: ["HDMI / USB Not Detecting", "Stuck in Standby Mode", "Overheating Mainboard", "No Signal / Tuner Fault", "Short-Circuit Voltage Drop"],
    fixesHi: ["HDMI / USB पोर्ट काम न करना", "स्टैंडबाय मोड से ऑन न होना", "मदरबोर्ड ज़्यादा गर्म होना", "नो सिग्नल / शॉर्ट-सर्किट"],
    turnaroundEn: "1 – 2 Days",
    turnaroundHi: "1 – 2 दिन"
  },
  {
    id: "software-solutions",
    num: "05",
    category: "software",
    flagship: false,
    badgeEn: "FIRMWARE",
    badgeHi: "सॉफ्टवेयर",
    image: "assets/images/real-oscilloscope.jpg",
    icon: "code",
    titleEn: "Software Problem Solutions",
    titleHi: "सॉफ्टवेयर प्रॉब्लम सॉल्यूशन",
    shortEn: "Android/Smart TV logo hang fix, firmware flashing, eMMC programming, Wi-Fi errors & bootloop recovery.",
    shortHi: "स्मार्ट टीवी लोगो हैंग, फर्मवेयर फ्लैशिंग, eMMC प्रोग्रामिंग और बूटलूप रिकवरी।",
    descEn: "Smart TV stuck on Android or brand logo? We perform verified firmware flashing, eMMC dump recovery, OS updates, app crash fixes, and factory service menu calibration.",
    descHi: "क्या स्मार्ट टीवी ब्रांड लोगो या Android स्क्रीन पर अटक गया है? हमारे यहाँ फर्मवेयर फ्लैशिंग, OS अपडेट और बूटलूप फिक्स सुरक्षित रूप से किया जाता है।",
    fixes: ["Stuck on Brand/Android Logo", "Auto Restart / Bootloop", "Wi-Fi & Bluetooth Error", "Inverted / Upside-Down Picture", "eMMC Dump Reprogramming"],
    fixesHi: ["Android / कंपनी लोगो पर अटकना", "टीवी अपने आप रीस्टार्ट होना", "Wi-Fi व ब्लूटूथ कनेक्ट न होना", "उल्टा चित्र / eMMC प्रोग्रामिंग"],
    turnaroundEn: "2 – 6 Hours",
    turnaroundHi: "2 – 6 घंटे"
  },
  {
    id: "monitor-repairing",
    num: "06",
    category: "tv",
    flagship: false,
    badgeEn: "PC & OFFICE",
    badgeHi: "मॉनिटर",
    image: "assets/images/real-monitor.jpg",
    icon: "monitor",
    titleEn: "Monitor Repairing",
    titleHi: "मॉनिटर रिपेयरिंग",
    shortEn: "Desktop, CCTV, office & gaming monitor power, display cable, panel tint & refresh-rate troubleshooting.",
    shortHi: "डेस्कटॉप, CCTV, ऑफिस और गेमिंग मॉनिटर की पावर, डिस्प्ले और कलर रिपेयरिंग।",
    descEn: "Fast turnaround servicing for IPS, LED, LCD, and wide-screen monitors used in homes, shops, schools, offices, and CCTV control desks.",
    descHi: "घर, दुकान, ऑफिस, स्कूल और CCTV सिस्टम में उपयोग होने वाले IPS, LED व LCD मॉनिटर की तेज़ और भरोसेमंद रिपेयर।",
    fixes: ["No Power / Adapter Port", "Flickering Screen", "HDMI / VGA No Signal", "Lines or Faded Display", "Backlight Dimming"],
    fixesHi: ["मॉनिटर ऑन न होना / एडॉप्टर पिन", "स्क्रीन कांपना या फ्लिकर होना", "HDMI / VGA नो सिग्नल", "डिस्प्ले धुंधला या कम चमक"],
    turnaroundEn: "Same Day – 24 Hrs",
    turnaroundHi: "उसी दिन – 24 घंटे"
  },
  {
    id: "plasma-tv",
    num: "07",
    category: "tv",
    flagship: false,
    badgeEn: "SPECIALIST",
    badgeHi: "स्पेशलिस्ट",
    image: "assets/images/real-soldering-pcb.jpg",
    icon: "layers",
    titleEn: "Plasma TV Repairing",
    titleHi: "प्लाज्मा TV रिपेयरिंग",
    shortEn: "Dedicated Y-Sustain, Z-Sustain, X-Main, buffer board & power module servicing for classic Plasma TVs.",
    shortHi: "प्लाज्मा टीवी के Y-सस्टेन, Z-सस्टेन, बफर बोर्ड और पावर मॉड्यूल की विशेषज्ञ रिपेयर।",
    descEn: "Plasma TVs run high-voltage sustain circuits requiring specialist care. We diagnose Y-SUS, Z-SUS, Logic, and SMPS faults with safety-first calibration.",
    descHi: "प्लाज्मा टीवी के हाई-वोल्टेज सस्टेन सर्किट की रिपेयर के लिए विशेष अनुभव की ज़रूरत होती है। हम सुरक्षित कैलिब्रेशन के साथ रिपेयर करते हैं।",
    fixes: ["Clicking Sound / Won't Start", "Dark Screen with Sound", "Red/Green Snow Sparkles", "Y-SUS / Z-SUS Board Fault", "Thermal Shutdown"],
    fixesHi: ["टिक-टिक आवाज़ पर ऑन न होना", "आवाज़ है पर स्क्रीन काली", "स्क्रीन पर लाल/हरे डॉट्स", "Y-SUS / Z-SUS बोर्ड खराबी"],
    turnaroundEn: "1 – 3 Days",
    turnaroundHi: "1 – 3 दिन"
  },
  {
    id: "4k-8k-oled",
    num: "08",
    category: "tv",
    flagship: true,
    badgeEn: "ULTRA HD",
    badgeHi: "4K / 8K OLED",
    image: "assets/images/real-tv-screen.jpg",
    icon: "sparkles",
    titleEn: "4K, 8K & OLED TV Services",
    titleHi: "4K, 8K और OLED TV सर्विस",
    shortEn: "High-precision servicing for ultra-thin OLED, QLED, Mini-LED, 4K & 8K flagship Smart TVs.",
    shortHi: "अल्ट्रा-थिन OLED, QLED, Mini-LED, 4K और 8K स्मार्ट टीवी के लिए प्रीमियम सर्विसिंग।",
    descEn: "Modern bezel-less 4K/8K and OLED TVs demand ESD-safe handling, T-CON diagnostics, high-speed LVDS/V-by-One testing, and careful display calibration.",
    descHi: "आधुनिक बेज़ेल-लेस 4K/8K और OLED टीवी को ESD-सेफ हैंडलिंग, T-CON डायग्नोसिस और V-by-One सिग्नल टेस्टिंग के साथ सुरक्षित रूप से रिपेयर किया जाता है।",
    fixes: ["OLED / QLED Power Fault", "4K T-CON Double Image", "Color Banding & Flicker", "Bezel-Less Frame Care", "Smart Mainboard Servicing"],
    fixesHi: ["OLED / QLED पावर फॉल्ट", "4K T-CON डबल इमेज समस्या", "कलर बैंडिंग व फ्लिकर", "बेज़ेल-लेस पैनल सेफ हैंडलिंग"],
    turnaroundEn: "1 – 2 Days",
    turnaroundHi: "1 – 2 दिन"
  },
  {
    id: "new-display",
    num: "09",
    category: "panel",
    flagship: false,
    badgeEn: "GENUINE PANEL",
    badgeHi: "नया डिस्प्ले",
    image: "assets/images/shop-banner-poster.jpg",
    icon: "screen",
    titleEn: "New Display Installation",
    titleHi: "नया डिस्प्ले इंस्टॉलेशन",
    shortEn: "Clean dust-free installation of genuine replacement LED/LCD/4K panels for physically cracked screens.",
    shortHi: "टूटी हुई स्क्रीन के लिए ओरिजिनल क्वालिटी नया LED/LCD/4K डिस्प्ले सुरक्षित रूप से इंस्टॉल।",
    descEn: "When a TV glass panel is physically broken or shattered, we source matched-resolution replacement displays and install them with proper frame alignment, padding, and color calibration.",
    descHi: "यदि टीवी का ग्लास पैनल पूरी तरह टूट चुका हो, तो सही रेजोल्यूशन का नया डिस्प्ले फ्रेम अलाइनमेंट और कलर कैलिब्रेशन के साथ फिट किया जाता है।",
    fixes: ["Cracked / Broken Glass", "Black Ink Blotches", "Spider-Web Impact Marks", "Full HD & 4K Panels", "Factory Color Tuning"],
    fixesHi: ["फिजिकल टूटा हुआ ग्लास पैनल", "काली स्याही जैसे धब्बे", "फुल HD व 4K नया डिस्प्ले", "सही कलर ट्यूनिंग व फिटिंग"],
    turnaroundEn: "1 – 3 Days",
    turnaroundHi: "1 – 3 दिन"
  },
  {
    id: "display-repair",
    num: "10",
    category: "panel",
    flagship: false,
    badgeEn: "DISPLAY CARE",
    badgeHi: "डिस्प्ले रिपेयर",
    image: "assets/images/owner-bonding-work.jpg",
    icon: "sliders",
    titleEn: "LED / LCD Display Repair",
    titleHi: "LED / LCD डिस्प्ले रिपेयर",
    shortEn: "T-CON board repair, double-image bypass, polarizer film checks, backlight & scalar PCB restoration.",
    shortHi: "T-CON बोर्ड, डबल इमेज, स्केलर PCB और बैकलिट से जुड़ी डिस्प्ले समस्याओं का समाधान।",
    descEn: "We diagnose the exact root cause between T-CON, scalar PCB, CKV lines, and COF ribbons to repair your existing display reliably whenever replacement isn't necessary.",
    descHi: "T-CON, स्केलर PCB, CKV लाइन और COF रिबन की सही जांच करके बिना अनावश्यक खर्च के मौजूदा डिस्प्ले को रिपेयर किया जाता है।",
    fixes: ["Double / Ghost Image", "Slow-Motion Trailing", "White / Grey Screen", "One-Side Dim Brightness", "Scalar PCB Voltage Fault"],
    fixesHi: ["डबल इमेज / हिलता हुआ चित्र", "स्लो-मोशन या घोस्ट शैडो", "सफेद या ग्रे खाली स्क्रीन", "T-CON / स्केलर PCB फॉल्ट"],
    turnaroundEn: "Same Day – 2 Days",
    turnaroundHi: "उसी दिन – 2 दिन"
  }
];

const DIAGNOSTIC_RULES = {
  dead: {
    titleEn: "Power Supply / SMPS Fault Detected",
    titleHi: "पावर सप्लाई / SMPS फॉल्ट संभावित",
    moduleEn: "SMPS Board / Standby Fuse / Regulator",
    moduleHi: "SMPS बोर्ड / फ्यूज / रेगुलेटर",
    serviceId: "power-supply",
    serviceNameEn: "Power Supply Repair",
    serviceNameHi: "पावर सप्लाई रिपेयर",
    etaEn: "Same Day Diagnostics",
    etaHi: "उसी दिन जांच और रिपेयर",
    tipEn: "Avoid repeatedly plugging/unplugging the TV. Bring it in for a safe surge & capacitor voltage check.",
    tipHi: "टीवी को बार-बार प्लग इन/आउट न करें। सुरक्षित वोल्टेज जांच के लिए शॉप पर लाएं।"
  },
  lines: {
    titleEn: "COF / TAB Panel Bonding Fault",
    titleHi: "COF / TAB पैनल बॉन्डिंग फॉल्ट",
    moduleEn: "Flex Ribbon COF / Scalar PCB",
    moduleHi: "फ्लेक्स रिबन COF / स्केलर PCB",
    serviceId: "panel-bonding",
    serviceNameEn: "Panel Bonding",
    serviceNameHi: "पैनल बॉन्डिंग",
    etaEn: "Same Day – 2 Days",
    etaHi: "उसी दिन – 2 दिन",
    tipEn: "Vertical/horizontal lines are often repairable via our Panel Bonding Machine — no need to replace the whole display!",
    tipHi: "खड़ी या आड़ी लाइनें हमारी बॉन्डिंग मशीन से रिपेयर हो सकती हैं — पूरा डिस्प्ले बदलने की ज़रूरत नहीं पड़ती!"
  },
  nosoundpic: {
    titleEn: "Backlight or T-CON Display Fault",
    titleHi: "बैकलिट या T-CON डिस्प्ले फॉल्ट",
    moduleEn: "LED Backlight Strips / Driver IC / T-CON",
    moduleHi: "LED बैकलिट स्ट्रिप / ड्राइवर IC / T-CON",
    serviceId: "led-lcd-tv",
    serviceNameEn: "LED/LCD TV Repairing",
    serviceNameHi: "LED/LCD TV रिपेयरिंग",
    etaEn: "Same Day – 24 Hours",
    etaHi: "उसी दिन – 24 घंटे",
    tipEn: "If sound plays normally with a dark screen, shine a phone flashlight at the screen — a faint picture confirms backlight repair.",
    tipHi: "आवाज़ आ रही हो और स्क्रीन काली हो तो मोबाइल टॉर्च जलाकर देखें — हल्का चित्र दिखे तो बैकलिट रिपेयर होगी।"
  },
  double: {
    titleEn: "Scalar / CKV Signal Sync Issue",
    titleHi: "स्केलर / CKV सिग्नल सिंक समस्या",
    moduleEn: "Display Panel CKV / T-CON Board",
    moduleHi: "डिस्प्ले पैनल CKV / T-CON बोर्ड",
    serviceId: "display-repair",
    serviceNameEn: "LED/LCD Display Repair",
    serviceNameHi: "LED/LCD डिस्प्ले रिपेयर",
    etaEn: "Same Day – 2 Days",
    etaHi: "उसी दिन – 2 दिन",
    tipEn: "Double or jumping images are handled with precision microscope & bonding-lab calibration.",
    tipHi: "डबल या जंपिंग इमेज को माइक्रोस्कोप और बॉन्डिंग लैब कैलिब्रेशन से सुधारा जाता है।"
  },
  logo: {
    titleEn: "Smart TV Firmware / Software Hang",
    titleHi: "स्मार्ट टीवी सॉफ्टवेयर / फर्मवेयर हैंग",
    moduleEn: "Android OS / eMMC Chip / Bootloader",
    moduleHi: "Android OS / eMMC चिप / बूटलोडर",
    serviceId: "software-solutions",
    serviceNameEn: "Software Problem Solutions",
    serviceNameHi: "सॉफ्टवेयर प्रॉब्लम सॉल्यूशन",
    etaEn: "2 – 6 Hours",
    etaHi: "2 – 6 घंटे",
    tipEn: "Never flash random USB files from the internet — mismatched firmware can invert display or brick the mainboard.",
    tipHi: "इंटरनेट से कोई भी अनजानी फाइल USB से फ्लैश न करें — इससे मदरबोर्ड बंद हो सकता है।"
  },
  crack: {
    titleEn: "Physical Glass Panel Damage",
    titleHi: "फिजिकल ग्लास पैनल डैमेज",
    moduleEn: "Broken LCD / LED / OLED Matrix",
    moduleHi: "टूटी हुई LCD / LED / OLED स्क्रीन",
    serviceId: "new-display",
    serviceNameEn: "New Display Installation",
    serviceNameHi: "नया डिस्प्ले इंस्टॉलेशन",
    etaEn: "1 – 3 Days (Model Dependent)",
    etaHi: "1 – 3 दिन (मॉडल के अनुसार)",
    tipEn: "Send a photo of the TV model sticker (back side) on WhatsApp to confirm panel availability and best quote.",
    tipHi: "सही डिस्प्ले उपलब्धता और रेट के लिए टीवी के पीछे वाले मॉडल स्टीकर की फोटो WhatsApp करें।"
  }
};

const GALLERY_ITEMS = [
  {
    src: "assets/images/shop-banner-poster.jpg",
    category: "poster",
    wide: true,
    contain: true,
    titleEn: "Official Bhaskar Electronics Banner Poster",
    titleHi: "भास्कर इलेक्ट्रॉनिक्स ऑफिशियल बैनर पोस्टर",
    catLabelEn: "Official Poster",
    catLabelHi: "ऑफिशियल पोस्टर"
  },
  {
    src: "assets/images/owner-bonding-work.jpg",
    category: "workshop",
    wide: false,
    contain: false,
    titleEn: "Virendra Bhaskar — Live COF Panel Bonding Operation",
    titleHi: "वीरेंद्र भास्कर — लाइव पैनल बॉन्डिंग मशीन कार्य",
    catLabelEn: "Real Workshop Photo",
    catLabelHi: "असली वर्कशॉप फोटो"
  },
  {
    src: "assets/images/be-logo.jpg",
    category: "poster",
    wide: false,
    contain: true,
    titleEn: "Official BE Chrome Identity Emblem",
    titleHi: "ऑफिशियल BE लोगो पहचान",
    catLabelEn: "Brand Identity",
    catLabelHi: "ब्रांड लोगो"
  },
  {
    src: "assets/images/real-tv-screen.jpg",
    category: "display",
    wide: false,
    contain: false,
    titleEn: "LED / 4K Smart TV Display Calibration",
    titleHi: "LED / 4K स्मार्ट टीवी डिस्प्ले कैलिब्रेशन",
    catLabelEn: "Real TV Display",
    catLabelHi: "असली टीवी डिस्प्ले"
  },
  {
    src: "assets/images/real-soldering-pcb.jpg",
    category: "lab",
    wide: false,
    contain: false,
    titleEn: "Precision Soldering & Component Replacement",
    titleHi: "सटीक सोल्डरिंग व पार्ट्स रिपेयर",
    catLabelEn: "Repair Workbench",
    catLabelHi: "रिपेयर वर्कबेंच"
  },
  {
    src: "assets/images/real-motherboard.jpg",
    category: "lab",
    wide: false,
    contain: false,
    titleEn: "Real PCB & Processor Chip Inspection",
    titleHi: "असली PCB व प्रोसेसर चिप जांच",
    catLabelEn: "PCB Diagnostics",
    catLabelHi: "PCB जांच"
  },
  {
    src: "assets/images/real-power-supply.jpg",
    category: "lab",
    wide: false,
    contain: false,
    titleEn: "SMPS Power Supply Circuit Board",
    titleHi: "SMPS पावर सप्लाई सर्किट बोर्ड",
    catLabelEn: "Power Module",
    catLabelHi: "पावर मॉड्यूल"
  },
  {
    src: "assets/images/real-oscilloscope.jpg",
    category: "lab",
    wide: false,
    contain: false,
    titleEn: "Oscilloscope Signal & Voltage Testing",
    titleHi: "ऑसिलोस्कोप सिग्नल व वोल्टेज टेस्टिंग",
    catLabelEn: "Signal Testing",
    catLabelHi: "सिग्नल टेस्टिंग"
  },
  {
    src: "assets/images/real-monitor.jpg",
    category: "display",
    wide: false,
    contain: false,
    titleEn: "Desktop & IPS Monitor Servicing",
    titleHi: "डेस्कटॉप व IPS मॉनिटर सर्विसिंग",
    catLabelEn: "Monitors",
    catLabelHi: "मॉनिटर"
  }
];

const FAQ_DATA = [
  {
    qEn: "Can vertical or horizontal lines on my LED TV be repaired without replacing the whole screen?",
    qHi: "क्या LED टीवी पर आने वाली खड़ी या आड़ी लाइनें पूरा डिस्प्ले बदले बिना ठीक हो सकती हैं?",
    aEn: "Yes! In most cases where the glass isn't physically cracked, lines and blank bands are caused by loose or corroded COF flex ribbons. Our ACF Panel Bonding Machine repairs these directly at a fraction of the cost of a new display.",
    aHi: "हाँ! ज़्यादातर मामलों में जब ग्लास टूटा नहीं होता, तो लाइनें COF रिबन खराब होने से आती हैं। हमारी ACF पैनल बॉन्डिंग मशीन इसे बिना नया डिस्प्ले लगाए कम खर्च में ठीक कर सकती है।"
  },
  {
    qEn: "Which TV brands and sizes do you repair?",
    qHi: "आप किन-किन ब्रांड्स और साइज के टीवी रिपेयर करते हैं?",
    aEn: "We service all major brands including Samsung, LG, Sony, Mi/Xiaomi, OnePlus, TCL, Panasonic, Vu, Philips, Videocon, Haier, Realme, Thomson, Kodak, and more — from 24-inch monitors/TVs up to 85-inch 4K, 8K & OLED models.",
    aHi: "हम Samsung, LG, Sony, Mi, OnePlus, TCL, Panasonic, Vu, Philips, Videocon, Haier, Realme आदि सभी प्रमुख ब्रांड्स के 24 इंच से 85+ इंच तक के टीवी और मॉनिटर रिपेयर करते हैं।"
  },
  {
    qEn: "How can I get a quick estimate before visiting the shop?",
    qHi: "शॉप पर आने से पहले अनुमानित खर्च कैसे पता करें?",
    aEn: "Simply use our Smart Fault Scanner or Repair Booking form to send your TV brand, screen size, and a short photo/video of the issue directly to WhatsApp 8120914422. Virendra Bhaskar will share honest guidance right away.",
    aHi: "हमारे स्मार्ट फॉल्ट स्कैनर या बुकिंग फॉर्म से अपने टीवी का ब्रांड, साइज और समस्या की फोटो/वीडियो सीधे WhatsApp 8120914422 पर भेजें। आपको तुरंत सही सलाह मिल जाएगी।"
  },
  {
    qEn: "Where is Bhaskar Electronics located in Kanker?",
    qHi: "कांकेर में भास्कर इलेक्ट्रॉनिक्स की दुकान कहाँ स्थित है?",
    aEn: "Main Road, Jhuniapara, In Front of Gayatri Mandir, Near HDFC Bank, District Kanker, Chhattisgarh – 494334. Call 8120914422 or 7024489915 anytime for directions.",
    aHi: "मेन रोड, झुनियापारा, गायत्री मंदिर के सामने, HDFC बैंक के पास, जिला कांकेर, छत्तीसगढ़ – 494334। रास्ते की जानकारी के लिए 8120914422 या 7024489915 पर कॉल करें।"
  },
  {
    qEn: "Do you handle Smart TV software issues like stuck Android logo or auto restart?",
    qHi: "क्या आप स्मार्ट टीवी के लोगो हैंग या बार-बार रीस्टार्ट होने जैसी सॉफ्टवेयर समस्याएं ठीक करते हैं?",
    aEn: "Yes. We provide verified firmware flashing, eMMC chip programming, bootloop recovery, and software updates for Android, Google TV, and non-Android Smart TVs.",
    aHi: "जी हाँ, हम Android, Google TV और सभी स्मार्ट टीवी के लिए फर्मवेयर फ्लैशिंग, eMMC प्रोग्रामिंग और बूटलूप रिकवरी करते हैं।"
  }
];
