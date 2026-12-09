(function () {
  "use strict";
  const dictionaries = {
    en: {
      "Vérifiez votre panier, renseignez vos coordonnées et confirmez votre commande. Aucun paiement en ligne n’est demandé.": "Review your cart, enter your details and confirm your order. No online payment is requested.",
      "Confirmer la commande": "Confirm order",
      "Le mode de paiement choisi est enregistré avec votre commande; aucun paiement n’est traité en ligne.": "Your chosen payment method is saved with your order; no payment is processed online.",
      "Commande enregistrée": "Order received",
      "Votre commande a été effectuée.": "Your order has been placed.",
      "Le serveur n’a pas confirmé l’enregistrement de la commande.": "The server did not confirm that the order was saved.",
      "Le checkout collecte les coordonnées et enregistre la commande sur le serveur du site; le propriétaire peut aussi être notifié par e-mail. La commande n’est pas une vente : aucun paiement en ligne n’est traité et aucune livraison n’est garantie. Utilisez des informations fictives pour tout essai.": "The checkout collects your details and saves the order on the site's server; the owner may also be notified by email. The order is not a sale: no online payment is processed and no delivery is guaranteed. Use fictitious information for any test.",
      "Le checkout demande le nom, l’adresse e-mail, le téléphone et l’adresse du client. Après validation, ces informations, les articles et le total sont enregistrés dans un fichier privé du serveur, consultable par le propriétaire du site. Un e-mail de notification peut aussi être envoyé via Resend, qui traite les données selon ses propres conditions et règles de confidentialité. Ce parcours sert uniquement aux tests du portfolio : utilisez des informations fictives, pas de vraies données personnelles.": "The checkout asks for the customer's name, email address, phone number and address. After validation, this information, the items and the total are saved in a private server file that only the site owner can view. A notification email may also be sent through Resend, which processes the data under its own terms and privacy rules. This flow is for portfolio testing only: use fictitious information, not real personal data.",
      "Le moyen de paiement choisi est enregistré avec la commande, mais aucun paiement n’est demandé ou traité en ligne et aucun produit n’est livré automatiquement.": "The chosen payment method is saved with the order, but no payment is requested or processed online and no product is delivered automatically.",
      "Impossible d’enregistrer la commande. Réessayez plus tard.": "Unable to save your order. Please try again later.",
      "Aller au contenu": "Skip to content",
      "Accueil": "Home", "Jeux": "Games", "Offres": "Deals", "À propos": "About", "Contact": "Contact",
      "Ouvrir le panier": "Open cart", "Ouvrir le menu": "Open menu", "Langue": "Language",
      "Navigation principale": "Main navigation", "Panier": "Cart", "Fermer le panier": "Close cart",
      "Votre plateforme de jeux vidéo : une sélection variée, des univers immersifs et les meilleurs prix.": "Your gaming destination: a varied selection, immersive worlds and great prices.",
      "Boutique": "Store", "Catalogue": "Catalogue", "Offres du moment": "Current deals", "Tendances": "Trending",
      "Zone de Jeux": "Zone de Jeux", "Contact": "Contact", "Mentions légales": "Legal notice", "CGV": "Terms and conditions",
      "Politique de confidentialité": "Privacy policy", "Tous droits réservés.": "All rights reserved.",
      "Quartier Wilaya, Tétouan 93000": "Wilaya district, Tetouan 93000",
      "Votre panier est vide": "Your cart is empty", "Ajoutez un jeu pour commencer l'aventure.": "Add a game to get started.",
      "Code promo": "Promo code", "Appliquer": "Apply", "Sous-total": "Subtotal", "Total": "Total",
      "Passer commande": "Proceed to checkout",
      "Votre panier est enregistré dans le stockage local de ce navigateur.": "Your cart is stored in this browser's local storage.",
      "Retirer": "Remove", "Moins": "Decrease quantity", "Plus": "Increase quantity",
      "Parlons": "Let's talk", "jeux.": "games.", "Une question, un bug à signaler ou une suggestion ? Écrivez-nous, nous répondons rapidement.": "A question, a bug to report or a suggestion? Send us a message and we'll get back to you soon.",
      "Adresse": "Address", "Téléphone": "Phone", "Email": "Email", "Envoyez-nous un message": "Send us a message",
      "Remplissez le formulaire, nous revenons vers vous au plus vite.": "Fill out the form and we'll get back to you as soon as possible.",
      "Nom": "Name", "Message": "Message", "Envoyer le message": "Send message", "Message envoyé !": "Message sent!",
      "Merci, nous vous répondrons très bientôt.": "Thank you, we'll be in touch soon.", "Envoyer un autre message": "Send another message",
      "FAQ": "FAQ", "Vos questions,": "Your questions,", "nos réponses.": "our answers.",
      "Comment ajouter un jeu au panier ?": "How do I add a game to my cart?",
      "Ouvrez une fiche jeu puis choisissez « Ajouter au panier ». Vous pouvez aussi l’ajouter directement depuis le catalogue.": "Open a game page and select “Add to cart”. You can also add it directly from the catalogue.",
      "Quels moyens de paiement sont proposés ?": "Which payment methods are available?",
      "Le checkout permet de choisir le paiement à la livraison ou le virement bancaire. Aucun paiement en ligne n’est traité sur ce site.": "Checkout offers cash on delivery or bank transfer. This site does not process online payments.",
      "Comment utiliser le code promo ZONE10 ?": "How do I use the ZONE10 promo code?",
      "Saisissez ZONE10 dans le champ code promo de votre panier ou de la page de commande pour obtenir 10 % de réduction.": "Enter ZONE10 in the promo code field in your cart or checkout to get 10% off.",
      "Où est enregistré mon panier ?": "Where is my cart stored?",
      "Votre panier est conservé dans le stockage local de votre navigateur. Il reste sur cet appareil et n’est pas synchronisé entre vos appareils.": "Your cart is stored in your browser's local storage. It stays on this device and is not synced between devices.",
      "Comment vous contacter ?": "How can I contact you?",
      "Utilisez notre formulaire de contact. Votre message est transmis au serveur pour traitement par l’équipe Zone de Jeux.": "Use our contact form. Your message is sent to our server for the Zone de Jeux team to process.",
      "Récapitulatif": "Order summary", "Code promo": "Promo code", "Moyen de paiement": "Payment method",
      "Paiement à la livraison": "Cash on delivery", "Virement bancaire": "Bank transfer",
      "J’accepte les": "I agree to the", "conditions générales de vente": "terms and conditions",
      "Confirmer la commande": "Place order", "Aucun paiement en ligne n’est effectué sur ce site.": "No online payment is processed on this site.",
      "Votre panier est vide.": "Your cart is empty.", "Retourner au catalogue": "Back to catalogue",
      "Commande reçue": "Order received", "Votre commande a bien été transmise.": "Your order has been received.",
      "Impossible d’envoyer la commande. Réessayez dans quelques instants.": "Unable to submit your order. Please try again shortly.",
      "Veuillez accepter les CGV pour continuer.": "Please accept the terms and conditions to continue.",
      "Une erreur est survenue. Veuillez réessayer.": "Something went wrong. Please try again.",
      "Merci ! Le code promo a été appliqué.": "Promo code applied.", "Code promo invalide.": "Invalid promo code."
    },
    ar: {
      "Vérifiez votre panier, renseignez vos coordonnées et confirmez votre commande. Aucun paiement en ligne n’est demandé.": "راجع سلتك وأدخل بياناتك وأكّد طلبك. لا يُطلب أي دفع عبر الإنترنت.",
      "Confirmer la commande": "تأكيد الطلب",
      "Le mode de paiement choisi est enregistré avec votre commande; aucun paiement n’est traité en ligne.": "تُسجَّل طريقة الدفع المختارة مع طلبك؛ ولا تتم معالجة أي دفع عبر الإنترنت.",
      "Commande enregistrée": "تم تسجيل الطلب",
      "Votre commande a été effectuée.": "تم تنفيذ طلبك بنجاح.",
      "Le serveur n’a pas confirmé l’enregistrement de la commande.": "لم يؤكد الخادم حفظ الطلب.",
      "Le checkout collecte les coordonnées et enregistre la commande sur le serveur du site; le propriétaire peut aussi être notifié par e-mail. La commande n’est pas une vente : aucun paiement en ligne n’est traité et aucune livraison n’est garantie. Utilisez des informations fictives pour tout essai.": "تجمع صفحة الطلب بياناتك وتحفظ الطلب على خادم الموقع، وقد يُبلَّغ المالك أيضاً عبر البريد الإلكتروني. الطلب ليس عملية بيع: لا تتم معالجة أي دفع عبر الإنترنت ولا يُضمن أي توصيل. استخدم معلومات وهمية في أي تجربة.",
      "Le checkout demande le nom, l’adresse e-mail, le téléphone et l’adresse du client. Après validation, ces informations, les articles et le total sont enregistrés dans un fichier privé du serveur, consultable par le propriétaire du site. Un e-mail de notification peut aussi être envoyé via Resend, qui traite les données selon ses propres conditions et règles de confidentialité. Ce parcours sert uniquement aux tests du portfolio : utilisez des informations fictives, pas de vraies données personnelles.": "تطلب صفحة الطلب الاسم والبريد الإلكتروني والهاتف والعنوان. بعد التأكيد تُحفظ هذه المعلومات والمنتجات والمجموع في ملف خاص على الخادم يمكن لمالك الموقع الاطلاع عليه. وقد يُرسل أيضاً بريد إشعار عبر Resend الذي يعالج البيانات وفق شروطه وقواعد الخصوصية الخاصة به. هذه الخطوات مخصصة لاختبار معرض الأعمال فقط: استخدم معلومات وهمية وليس بيانات شخصية حقيقية.",
      "Le moyen de paiement choisi est enregistré avec la commande, mais aucun paiement n’est demandé ou traité en ligne et aucun produit n’est livré automatiquement.": "تُسجَّل طريقة الدفع المختارة مع الطلب، لكن لا يُطلب أو يُعالج أي دفع عبر الإنترنت ولا يُسلَّم أي منتج تلقائياً.",
      "Impossible d’enregistrer la commande. Réessayez plus tard.": "تعذر حفظ الطلب. حاول مرة أخرى لاحقاً.",
      "Aller au contenu": "انتقل إلى المحتوى",
      "Accueil": "الرئيسية", "Jeux": "الألعاب", "Offres": "العروض", "À propos": "من نحن", "Contact": "اتصل بنا",
      "Ouvrir le panier": "افتح السلة", "Ouvrir le menu": "افتح القائمة", "Langue": "اللغة",
      "Navigation principale": "التنقل الرئيسي", "Panier": "السلة", "Fermer le panier": "أغلق السلة",
      "Votre plateforme de jeux vidéo : une sélection variée, des univers immersifs et les meilleurs prix.": "وجهتك لألعاب الفيديو: تشكيلة متنوعة وعوالم غامرة وأسعار مناسبة.",
      "Boutique": "المتجر", "Catalogue": "الكتالوج", "Offres du moment": "العروض الحالية", "Tendances": "الأكثر رواجاً",
      "Mentions légales": "إشعار قانوني", "CGV": "الشروط والأحكام",
      "Politique de confidentialité": "سياسة الخصوصية", "Tous droits réservés.": "جميع الحقوق محفوظة.",
      "Quartier Wilaya, Tétouan 93000": "حي الولاية، تطوان 93000",
      "Votre panier est vide": "سلتك فارغة", "Ajoutez un jeu pour commencer l'aventure.": "أضف لعبة لبدء المغامرة.",
      "Code promo": "رمز الخصم", "Appliquer": "تطبيق", "Sous-total": "المجموع الفرعي", "Total": "الإجمالي",
      "Passer commande": "إتمام الطلب",
      "Votre panier est enregistré dans le stockage local de ce navigateur.": "يُحفظ محتوى سلتك في التخزين المحلي لهذا المتصفح.",
      "Retirer": "إزالة", "Moins": "تقليل الكمية", "Plus": "زيادة الكمية",
      "Parlons": "لنتحدث عن", "jeux.": "الألعاب.",
      "Une question, un bug à signaler ou une suggestion ? Écrivez-nous, nous répondons rapidement.": "لديك سؤال أو مشكلة أو اقتراح؟ أرسل لنا رسالة وسنرد عليك قريباً.",
      "Adresse": "العنوان", "Téléphone": "الهاتف", "Email": "البريد الإلكتروني", "Envoyez-nous un message": "أرسل لنا رسالة",
      "Remplissez le formulaire, nous revenons vers vous au plus vite.": "املأ النموذج وسنتواصل معك في أقرب وقت.",
      "Nom": "الاسم", "Message": "الرسالة", "Envoyer le message": "إرسال الرسالة", "Message envoyé !": "تم إرسال الرسالة!",
      "Merci, nous vous répondrons très bientôt.": "شكراً، سنرد عليك قريباً.", "Envoyer un autre message": "إرسال رسالة أخرى",
      "FAQ": "الأسئلة الشائعة", "Vos questions,": "أسئلتكم،", "nos réponses.": "وإجاباتنا.",
      "Comment ajouter un jeu au panier ?": "كيف أضيف لعبة إلى السلة؟",
      "Ouvrez une fiche jeu puis choisissez « Ajouter au panier ». Vous pouvez aussi l’ajouter directement depuis le catalogue.": "افتح صفحة اللعبة واختر «أضف إلى السلة». يمكنك أيضاً إضافتها مباشرة من الكتالوج.",
      "Quels moyens de paiement sont proposés ?": "ما وسائل الدفع المتاحة؟",
      "Le checkout permet de choisir le paiement à la livraison ou le virement bancaire. Aucun paiement en ligne n’est traité sur ce site.": "يمكنك اختيار الدفع عند الاستلام أو التحويل البنكي. لا تتم معالجة المدفوعات عبر الإنترنت في هذا الموقع.",
      "Comment utiliser le code promo ZONE10 ?": "كيف أستخدم رمز الخصم ZONE10؟",
      "Saisissez ZONE10 dans le champ code promo de votre panier ou de la page de commande pour obtenir 10 % de réduction.": "أدخل ZONE10 في خانة رمز الخصم في السلة أو صفحة الطلب للحصول على خصم 10٪.",
      "Où est enregistré mon panier ?": "أين تُحفظ سلتي؟",
      "Votre panier est conservé dans le stockage local de votre navigateur. Il reste sur cet appareil et n’est pas synchronisé entre vos appareils.": "تُحفظ سلتك في التخزين المحلي للمتصفح على هذا الجهاز ولا تتم مزامنتها مع أجهزتك الأخرى.",
      "Comment vous contacter ?": "كيف أتواصل معكم؟",
      "Utilisez notre formulaire de contact. Votre message est transmis au serveur pour traitement par l’équipe Zone de Jeux.": "استخدم نموذج الاتصال. تُرسل رسالتك إلى الخادم ليعالجها فريق Zone de Jeux.",
      "Récapitulatif": "ملخص الطلب", "Moyen de paiement": "طريقة الدفع",
      "Paiement à la livraison": "الدفع عند الاستلام", "Virement bancaire": "تحويل بنكي",
      "J’accepte les": "أوافق على", "conditions générales de vente": "الشروط والأحكام",
      "Confirmer la commande": "تأكيد الطلب", "Aucun paiement en ligne n’est effectué sur ce site.": "لا يتم إجراء أي دفع إلكتروني على هذا الموقع.",
      "Votre panier est vide.": "سلتك فارغة.", "Retourner au catalogue": "العودة إلى الكتالوج",
      "Commande reçue": "تم استلام الطلب", "Votre commande a bien été transmise.": "تم إرسال طلبك بنجاح.",
      "Impossible d’envoyer la commande. Réessayez dans quelques instants.": "تعذر إرسال الطلب. حاول مرة أخرى بعد قليل.",
      "Veuillez accepter les CGV pour continuer.": "يرجى الموافقة على الشروط والأحكام للمتابعة.",
      "Une erreur est survenue. Veuillez réessayer.": "حدث خطأ. يرجى المحاولة مرة أخرى.",
      "Merci ! Le code promo a été appliqué.": "تم تطبيق رمز الخصم.", "Code promo invalide.": "رمز الخصم غير صالح."
    }
  };
  Object.assign(dictionaries.en, {
    "Une expérience gaming immersive. Explore les meilleurs jeux, découvre de nouveaux univers et trouve ton prochain défi.": "An immersive gaming experience. Explore great games, discover new worlds and find your next challenge.",
    "Explorer les jeux": "Explore games", "Voir les offres": "View deals", "Jeux disponibles": "Games available", "Plateformes": "Platforms",
    "Jeux à découvrir": "Games to discover", "Scroll to explore": "Scroll to explore",
    "Des univers incontournables, prêts à être explorés. Faites défiler pour les découvrir.": "Unmissable worlds, ready to explore. Scroll to discover them.",
    "La sélection": "The selection", "à ne pas manquer.": "not to be missed.", "Découvrir le jeu": "Discover the game",
    "Explorer": "Explore", "Les offres": "Current", "du moment.": "deals.", "Des prix réduits sur une sélection de jeux. Profitez-en avant la fin de la semaine.": "Discounts on selected games. Take advantage before the end of the week.",
    "Jours": "Days", "Heures": "Hours", "Min": "Min", "Sec": "Sec", "Voir tout le catalogue": "View the full catalogue",
    "Choisis ton": "Choose your", "prochain monde.": "next world.", "Des univers épiques, des défis intenses et des expériences inoubliables.": "Epic worlds, intense challenges and unforgettable experiences.",
    "Rechercher un jeu…": "Search games…", "Trier par défaut": "Default sorting", "Meilleures promos": "Best deals",
    "Prix croissant": "Price: low to high", "Prix décroissant": "Price: high to low", "Nom A → Z": "Name A → Z",
    "Aucun résultat": "No results", "Aucun jeu ne correspond à votre recherche.": "No games match your search.", "Réinitialiser": "Reset",
    "Ton setup.": "Your setup.", "Tes règles.": "Your rules.", "Que tu joues sur PC ou console, trouve le jeu qui correspond à ton style.": "Whether you play on PC or console, find a game that matches your style.",
    "Trouver mon jeu": "Find my game", "Le jeu,": "Gaming,", "en mieux.": "made better.", "Une sélection variée": "A varied selection",
    "Action, aventure, sport, course et bien plus. Trouve ton prochain coup de cœur.": "Action, adventure, sports, racing and more. Find your next favorite.",
    "Une expérience simple": "A simple experience", "Explore les fiches, compare les jeux et ajoute tes favoris au panier.": "Browse game pages, compare games and add your favorites to your cart.",
    "Des offres régulières": "Regular deals", "Des promotions sur une sélection de titres, mises à jour chaque semaine.": "Deals on selected titles, updated every week.",
    "Pour tous les joueurs": "For every player", "Une interface pensée pour les passionnés, sur ordinateur comme sur mobile.": "An interface made for players, on desktop and mobile.",
    "Reste dans": "Stay in", "la partie.": "the game.", "Inscris-toi pour suivre les nouveautés et les offres de Zone de Jeux.": "Sign up to hear about new releases and deals from Zone de Jeux.",
    "S'inscrire": "Sign up", "À la une": "In the spotlight", "cette saison.": "this season."
  });
  Object.assign(dictionaries.ar, {
    "Une expérience gaming immersive. Explore les meilleurs jeux, découvre de nouveaux univers et trouve ton prochain défi.": "تجربة ألعاب غامرة. اكتشف أفضل الألعاب والعوالم الجديدة وتحديك القادم.",
    "Explorer les jeux": "استكشف الألعاب", "Voir les offres": "شاهد العروض", "Jeux disponibles": "ألعاب متاحة", "Plateformes": "منصات",
    "Jeux à découvrir": "ألعاب لاكتشافها", "Des univers incontournables, prêts à être explorés. Faites défiler pour les découvrir.": "عوالم مميزة جاهزة للاستكشاف. مرر لاكتشافها.",
    "La sélection": "اختياراتنا", "à ne pas manquer.": "لا تفوتها.", "Découvrir le jeu": "اكتشف اللعبة", "Explorer": "استكشف",
    "Les offres": "عروض", "du moment.": "حالية.", "Des prix réduits sur une sélection de jeux. Profitez-en avant la fin de la semaine.": "أسعار مخفضة على مجموعة من الألعاب. استفد منها قبل نهاية الأسبوع.",
    "Jours": "أيام", "Heures": "ساعات", "Min": "دقيقة", "Sec": "ثانية", "Voir tout le catalogue": "عرض الكتالوج كاملاً",
    "Choisis ton": "اختر", "prochain monde.": "عالمك القادم.", "Des univers épiques, des défis intenses et des expériences inoubliables.": "عوالم ملحمية وتحديات قوية وتجارب لا تُنسى.",
    "Rechercher un jeu…": "ابحث عن لعبة…", "Trier par défaut": "الترتيب الافتراضي", "Meilleures promos": "أفضل العروض",
    "Prix croissant": "السعر: من الأقل", "Prix décroissant": "السعر: من الأعلى", "Nom A → Z": "الاسم أ ← ي",
    "Aucun résultat": "لا توجد نتائج", "Aucun jeu ne correspond à votre recherche.": "لا توجد لعبة تطابق بحثك.", "Réinitialiser": "إعادة ضبط",
    "Ton setup.": "تجهيزك.", "Tes règles.": "قواعدك.", "Que tu joues sur PC ou console, trouve le jeu qui correspond à ton style.": "سواء كنت تلعب على الحاسوب أو جهاز ألعاب، اعثر على اللعبة المناسبة لأسلوبك.",
    "Trouver mon jeu": "اعثر على لعبتي", "Le jeu,": "اللعب،", "en mieux.": "بشكل أفضل.", "Une sélection variée": "تشكيلة متنوعة",
    "Action, aventure, sport, course et bien plus. Trouve ton prochain coup de cœur.": "أكشن ومغامرات ورياضة وسباقات والمزيد. اكتشف لعبتك المفضلة القادمة.",
    "Une expérience simple": "تجربة سهلة", "Explore les fiches, compare les jeux et ajoute tes favoris au panier.": "تصفح صفحات الألعاب وقارن بينها وأضف المفضلة إلى سلتك.",
    "Des offres régulières": "عروض منتظمة", "Des promotions sur une sélection de titres, mises à jour chaque semaine.": "تخفيضات على مجموعة من الألعاب تتجدد كل أسبوع.",
    "Pour tous les joueurs": "لكل اللاعبين", "Une interface pensée pour les passionnés, sur ordinateur comme sur mobile.": "واجهة مصممة لعشاق الألعاب على الحاسوب والهاتف.",
    "Reste dans": "ابقَ", "la partie.": "في اللعبة.", "Inscris-toi pour suivre les nouveautés et les offres de Zone de Jeux.": "سجل لمتابعة الإصدارات الجديدة وعروض Zone de Jeux.",
    "S'inscrire": "سجل الآن", "À la une": "الأبرز", "cette saison.": "هذا الموسم."
  });
  Object.assign(dictionaries.en, {
    "Behind the game · Zone de Jeux": "Behind the game · Zone de Jeux", "Plus qu'un jeu.": "More than a game.", "Un univers.": "A whole world.",
    "Une destination imaginée pour celles et ceux qui aiment découvrir de nouveaux mondes, relever des défis et vivre chaque partie à fond.": "A destination for those who love discovering new worlds, taking on challenges and making every session count.",
    "Qui sommes-nous ?": "Who are we?", "Le bon jeu.": "The right game.", "Au bon moment.": "At the right time.",
    "Zone de Jeux est un espace dédié à la découverte du jeu vidéo. Notre objectif est simple : réunir dans une même interface des expériences variées et aider chaque joueur à trouver son prochain univers.": "Zone de Jeux is a place to discover video games. Our goal is simple: bring varied experiences together and help every player find their next world.",
    "Des aventures narratives aux jeux de sport, des mondes ouverts aux expériences de survie, le catalogue met en avant plusieurs styles de jeu. Chaque fiche présente les informations essentielles pour découvrir un titre avant de le choisir.": "From story-driven adventures and sports to open worlds and survival experiences, our catalogue showcases many styles. Each game page highlights the essentials before you choose.",
    "Parcourir la bibliothèque": "Browse the library", "Jeux à découvrir": "Games to discover", "Univers de jeu": "Game worlds",
    "Une bibliothèque qui évolue avec les joueurs.": "A library that grows with its players.", "Notre état d'esprit": "Our mindset",
    "Chaque joueur a son": "Every player has their", "propre monde.": "own world.",
    "Nous croyons qu'un bon jeu peut faire voyager, surprendre, rassembler et donner envie de recommencer. C'est cette diversité qui inspire Zone de Jeux.": "We believe a great game can transport, surprise and bring people together—and make them want to play again. That diversity inspires Zone de Jeux.",
    "« Trouve ton univers. Écris ton aventure. »": "“Find your world. Write your story.”", "Ce qui nous": "What drives",
    "anime.": "us.", "Une expérience construite autour de la découverte et du plaisir de jouer.": "An experience built around discovery and the joy of playing.",
    "La découverte": "Discovery", "Explorer des genres différents et mettre en lumière des univers capables de surprendre chaque joueur.": "Explore different genres and worlds that can surprise every player.",
    "La clarté": "Clarity", "Retrouver les informations importantes, les plateformes et les détails d'un jeu dans une présentation lisible.": "Find important information, platforms and game details in a clear presentation.",
    "Le plaisir de jouer": "The joy of play", "Une interface fluide, des visuels immersifs et une navigation conçue pour aller droit à l'essentiel.": "A smooth interface, immersive visuals and navigation that gets straight to the point.",
    "Prêt à trouver": "Ready to find", "ton prochain jeu ?": "your next game?", "Voir le catalogue": "View catalogue"
  });
  Object.assign(dictionaries.ar, {
    "Plus qu'un jeu.": "أكثر من مجرد لعبة.", "Un univers.": "إنه عالم كامل.",
    "Une destination imaginée pour celles et ceux qui aiment découvrir de nouveaux mondes, relever des défis et vivre chaque partie à fond.": "وجهة لعشاق اكتشاف عوالم جديدة وخوض التحديات والاستمتاع بكل جولة.",
    "Qui sommes-nous ?": "من نحن؟", "Le bon jeu.": "اللعبة المناسبة.", "Au bon moment.": "في الوقت المناسب.",
    "Zone de Jeux est un espace dédié à la découverte du jeu vidéo. Notre objectif est simple : réunir dans une même interface des expériences variées et aider chaque joueur à trouver son prochain univers.": "Zone de Jeux مساحة لاكتشاف ألعاب الفيديو. هدفنا بسيط: جمع تجارب متنوعة ومساعدة كل لاعب على العثور على عالمه القادم.",
    "Des aventures narratives aux jeux de sport, des mondes ouverts aux expériences de survie, le catalogue met en avant plusieurs styles de jeu. Chaque fiche présente les informations essentielles pour découvrir un titre avant de le choisir.": "من المغامرات القصصية والرياضة إلى العوالم المفتوحة وتجارب البقاء، يعرض الكتالوج أنماطاً متنوعة. تقدم كل صفحة أهم المعلومات قبل اختيار اللعبة.",
    "Parcourir la bibliothèque": "تصفح المكتبة", "Univers de jeu": "عوالم الألعاب",
    "Une bibliothèque qui évolue avec les joueurs.": "مكتبة تتطور مع اللاعبين.", "Notre état d'esprit": "فكرتنا",
    "Chaque joueur a son": "لكل لاعب", "propre monde.": "عالمه الخاص.",
    "Nous croyons qu'un bon jeu peut faire voyager, surprendre, rassembler et donner envie de recommencer. C'est cette diversité qui inspire Zone de Jeux.": "نؤمن أن اللعبة الجيدة تأخذك إلى عوالم جديدة وتفاجئك وتجمع اللاعبين وتدفعك للعودة. هذا التنوع هو مصدر إلهام Zone de Jeux.",
    "« Trouve ton univers. Écris ton aventure. »": "«اعثر على عالمك. واكتب مغامرتك.»", "Ce qui nous": "ما الذي",
    "anime.": "يلهمنا.", "Une expérience construite autour de la découverte et du plaisir de jouer.": "تجربة تتمحور حول الاكتشاف ومتعة اللعب.",
    "La découverte": "الاكتشاف", "Explorer des genres différents et mettre en lumière des univers capables de surprendre chaque joueur.": "اكتشف أنماطاً مختلفة وعوالم تفاجئ كل لاعب.",
    "La clarté": "الوضوح", "Retrouver les informations importantes, les plateformes et les détails d'un jeu dans une présentation lisible.": "اعثر على المعلومات والمنصات وتفاصيل اللعبة في عرض واضح.",
    "Le plaisir de jouer": "متعة اللعب", "Une interface fluide, des visuels immersifs et une navigation conçue pour aller droit à l'essentiel.": "واجهة سلسة وصور غامرة وتنقل يصل بك مباشرة إلى ما تريد.",
    "Prêt à trouver": "هل أنت مستعد للعثور على", "ton prochain jeu ?": "لعبتك القادمة؟", "Voir le catalogue": "عرض الكتالوج"
  });
  Object.assign(dictionaries.en, {
    "Veuillez saisir votre nom.": "Please enter your name.", "Adresse email invalide.": "Invalid email address.",
    "Votre message doit contenir au moins 10 caractères.": "Your message must contain at least 10 characters.",
    "Merci de corriger les champs en rouge.": "Please correct the fields marked in red.",
    "Parcourez notre sélection de jeux vidéo et trouvez votre prochaine aventure.": "Browse our video game selection and find your next adventure.",
    "Les présentes conditions décrivent le parcours de commande proposé sur Zone de Jeux. Les coordonnées de l’éditeur sont indiquées dans les mentions légales.": "These terms describe the ordering process offered by Zone de Jeux. The publisher's contact details are listed in the legal notice.",
    "Les fiches présentent les jeux et leurs prix en euros. Les offres et disponibilités affichées peuvent évoluer. Le code promotionnel ZONE10 ouvre droit à une réduction de 10 % sur le panier éligible, sous réserve de validité.": "Game pages show titles and prices in euros. Offers and availability may change. The ZONE10 promotion gives 10% off eligible baskets while valid.",
    "Le client vérifie les articles, les coordonnées et le montant récapitulatif avant de confirmer sa demande. Un accusé de réception de commande ne constitue pas une confirmation de disponibilité ni un débit de paiement.": "Customers should verify their items, contact details and order total before submitting. Receipt of an order request does not confirm availability or charge a payment.",
    "Le site permet de sélectionner le paiement à la livraison ou le virement bancaire. Aucun paiement en ligne n’est actuellement collecté par le site. Les modalités définitives de règlement et de livraison doivent être confirmées par l’éditeur avant toute vente réelle.": "The site lets customers select cash on delivery or bank transfer. No online payment is currently collected. The publisher must confirm final payment and delivery terms before real sales begin.",
    "Données traitées": "Data we process", "Panier et stockage local": "Cart and local storage",
    "Durée de conservation et destinataires": "Retention and recipients", "Vos droits": "Your rights", "Responsable du traitement": "Data controller",
    "Les messages envoyés via le formulaire sont reçus côté serveur et enregistrés pour permettre leur traitement et une réponse. Les demandes de commande transmises au serveur contiennent les coordonnées et les articles saisis afin de traiter la demande.": "Messages submitted through the form are received and stored on the server so they can be handled and answered. Order requests sent to the server contain the supplied contact details and items so the request can be processed.",
    "Le panier, les favoris et le code promo sont conservés dans le stockage local de votre navigateur. Ces données restent sur cet appareil; vous pouvez les supprimer en effaçant les données du site dans les paramètres de votre navigateur.": "Your cart, favourites and promo code are stored in your browser's local storage on this device. You can remove them by clearing this site's data in your browser settings.",
    "Les soumissions sont conservées dans les fichiers de données privés du serveur. L’éditeur doit définir et appliquer une durée de conservation adaptée, limiter l’accès à ces données et les supprimer lorsqu’elles ne sont plus nécessaires.": "Submissions are stored in private server data files. The publisher must set an appropriate retention period, restrict access and delete the data when it is no longer needed.",
    "Selon la réglementation applicable, vous pouvez demander l’accès, la rectification ou la suppression des données vous concernant. Pour exercer vos droits, contactez": "Subject to applicable law, you may request access to, correction or deletion of your personal data. To exercise your rights, contact",
    "Identité juridique et coordonnées du responsable du traitement : à compléter par l’éditeur avant la mise en production.": "The publisher must provide the data controller's legal identity and contact details before launch.",
    "Finaliser": "Complete", "la commande.": "your order.", "Vérifiez vos articles et choisissez votre mode de paiement.": "Review your items and choose a payment method.",
    "Vos coordonnées": "Your details", "Nom complet": "Full name", "Adresse e-mail": "Email address", "Téléphone": "Phone",
    "Adresse de livraison": "Delivery address", "Récapitulatif": "Order summary", "Retourner au catalogue": "Back to catalogue",
    "À propos du jeu": "About the game", "Informations": "Details", "Genre": "Genre", "Mode": "Mode",
    "Date de sortie": "Release date", "Code promo ZONE10 : −10 %": "Promo code ZONE10: 10% off",
    "Accès rapide après commande": "Quick access after ordering", "Boutique de démonstration sécurisée": "Secure demo store",
    "Éditeur du site": "Site publisher", "Hébergement": "Hosting", "Propriété intellectuelle": "Intellectual property",
    "Contact et litiges": "Contact and disputes", "Conditions de vente": "Sales terms", "Catalogue et prix": "Catalogue and prices",
    "Commande": "Order",     "Paiement": "Payment", "Livraison, rétractation et garanties": "Delivery, withdrawal and warranties",
    "Tous": "All", "Action": "Action", "RPG": "RPG", "Battle Royale": "Battle Royale", "Shooter": "Shooter",
    "Sport": "Sports", "Course": "Racing", "Aventure": "Adventure", "Horreur": "Horror",
    "Ajouter au panier": "Add to cart", "Nouveau": "New", "À découvrir aussi": "You may also like",
    "Vous aimerez": "You may also", "aussi.": "like.", "Plateforme": "Platform",
    "Le serveur de commande est inaccessible. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.": "The order server is unreachable. Run “npm start”, then open http://127.0.0.1:3000.",
    "Cette page est ouverte sans le serveur de commande. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.": "This page is open without the order server. Run “npm start”, then open http://127.0.0.1:3000.",
    "Veuillez saisir une adresse email valide.": "Please enter a valid email address.",
    "Veuillez accepter de recevoir les actualités.": "Please consent to receive updates.",
    "Votre demande d’inscription est enregistrée. L’envoi des newsletters sera activé après configuration d’un service de diffusion.": "Your signup request has been recorded. Newsletter delivery will start once a mailing service is configured.",
    "J’accepte de recevoir les actualités et offres par e-mail. Je peux retirer mon consentement à tout moment.": "I agree to receive news and offers by email. I can withdraw my consent at any time.",
    "Politique de confidentialité": "Privacy policy",
    "Le stockage local est indisponible. Votre panier ne sera pas conservé après fermeture du navigateur.": "Local storage is unavailable. Your cart will not be kept after closing the browser.",
    "La quantité maximale par article est de 20.": "The maximum quantity per item is 20.",
    "Le panier ne peut pas contenir plus de 30 articles.": "Your cart cannot contain more than 30 items."
  });
  Object.assign(dictionaries.ar, {
    "Veuillez saisir votre nom.": "يرجى إدخال اسمك.", "Adresse email invalide.": "عنوان البريد الإلكتروني غير صالح.",
    "Votre message doit contenir au moins 10 caractères.": "يجب ألا تقل رسالتك عن 10 أحرف.",
    "Merci de corriger les champs en rouge.": "يرجى تصحيح الحقول المحددة بالأحمر.",
    "Les présentes conditions décrivent le parcours de commande proposé sur Zone de Jeux. Les coordonnées de l’éditeur sont indiquées dans les mentions légales.": "توضح هذه الشروط خطوات الطلب عبر Zone de Jeux. بيانات الناشر متاحة في الإشعار القانوني.",
    "Les fiches présentent les jeux et leurs prix en euros. Les offres et disponibilités affichées peuvent évoluer. Le code promotionnel ZONE10 ouvre droit à une réduction de 10 % sur le panier éligible, sous réserve de validité.": "تعرض صفحات الألعاب وأسعارها باليورو. قد تتغير العروض والتوفر. يمنح الرمز ZONE10 خصماً بنسبة 10٪ على السلة المؤهلة ما دام سارياً.",
    "Le client vérifie les articles, les coordonnées et le montant récapitulatif avant de confirmer sa demande. Un accusé de réception de commande ne constitue pas une confirmation de disponibilité ni un débit de paiement.": "يراجع العميل المنتجات وبيانات الاتصال والإجمالي قبل تأكيد الطلب. إشعار استلام الطلب لا يؤكد التوفر ولا يعني خصم أي مبلغ.",
    "Le site permet de sélectionner le paiement à la livraison ou le virement bancaire. Aucun paiement en ligne n’est actuellement collecté par le site. Les modalités définitives de règlement et de livraison doivent être confirmées par l’éditeur avant toute vente réelle.": "يتيح الموقع اختيار الدفع عند الاستلام أو التحويل البنكي. لا يجمع الموقع أي مدفوعات إلكترونية حالياً. يجب على الناشر تأكيد شروط الدفع والتوصيل النهائية قبل بدء البيع الفعلي.",
    "Données traitées": "البيانات التي نعالجها", "Panier et stockage local": "السلة والتخزين المحلي",
    "Durée de conservation et destinataires": "مدة الاحتفاظ والجهات المستلمة", "Vos droits": "حقوقك", "Responsable du traitement": "مسؤول معالجة البيانات",
    "Les messages envoyés via le formulaire sont reçus côté serveur et enregistrés pour permettre leur traitement et une réponse. Les demandes de commande transmises au serveur contiennent les coordonnées et les articles saisis afin de traiter la demande.": "تصل الرسائل المرسلة عبر النموذج إلى الخادم وتُحفظ لمعالجتها والرد عليها. تتضمن طلبات الشراء بيانات الاتصال والمنتجات التي أدخلتها لمعالجة الطلب.",
    "Le panier, les favoris et le code promo sont conservés dans le stockage local de votre navigateur. Ces données restent sur cet appareil; vous pouvez les supprimer en effaçant les données du site dans les paramètres de votre navigateur.": "تُحفظ السلة والمفضلة ورمز الخصم في التخزين المحلي للمتصفح على هذا الجهاز. يمكنك حذفها من إعدادات المتصفح بمسح بيانات هذا الموقع.",
    "Les soumissions sont conservées dans les fichiers de données privés du serveur. L’éditeur doit définir et appliquer une durée de conservation adaptée, limiter l’accès à ces données et les supprimer lorsqu’elles ne sont plus nécessaires.": "تُحفظ الإرسالات في ملفات بيانات خاصة على الخادم. على الناشر تحديد مدة احتفاظ مناسبة وتقييد الوصول وحذف البيانات عند انتفاء الحاجة إليها.",
    "Identité juridique et coordonnées du responsable du traitement : à compléter par l’éditeur avant la mise en production.": "على الناشر استكمال الهوية القانونية وبيانات الاتصال بمسؤول معالجة البيانات قبل الإطلاق.",
    "Finaliser": "إتمام", "la commande.": "الطلب.", "Vérifiez vos articles et choisissez votre mode de paiement.": "راجع منتجاتك واختر طريقة الدفع.",
    "Vos coordonnées": "بياناتك", "Nom complet": "الاسم الكامل", "Adresse e-mail": "البريد الإلكتروني", "Téléphone": "الهاتف",
    "Adresse de livraison": "عنوان التوصيل", "Récapitulatif": "ملخص الطلب", "Retourner au catalogue": "العودة إلى الكتالوج",
    "À propos du jeu": "حول اللعبة", "Informations": "معلومات", "Genre": "النوع", "Mode": "النمط",
    "Date de sortie": "تاريخ الإصدار", "Accès rapide après commande": "وصول سريع بعد الطلب",
    "Boutique de démonstration sécurisée": "متجر تجريبي آمن", "Éditeur du site": "ناشر الموقع",
    "Hébergement": "الاستضافة", "Propriété intellectuelle": "الملكية الفكرية", "Contact et litiges": "الاتصال والنزاعات",
    "Conditions de vente": "شروط البيع", "Catalogue et prix": "الكتالوج والأسعار", "Commande": "الطلب",
    "Paiement": "الدفع", "Livraison, rétractation et garanties": "التوصيل والإلغاء والضمانات",
    "Tous": "الكل", "Action": "أكشن", "RPG": "أدوار", "Battle Royale": "باتل رويال", "Shooter": "تصويب",
    "Sport": "رياضة", "Course": "سباقات", "Aventure": "مغامرات", "Horreur": "رعب",
    "Ajouter au panier": "أضف إلى السلة", "Nouveau": "جديد", "À découvrir aussi": "اكتشف أيضاً",
    "Vous aimerez": "قد يعجبك", "aussi.": "أيضاً.", "Plateforme": "المنصة",
    "Le serveur de commande est inaccessible. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.": "خادم الطلبات غير متاح. شغّل «npm start»، ثم افتح http://127.0.0.1:3000.",
    "Cette page est ouverte sans le serveur de commande. Lancez « npm start », puis ouvrez http://127.0.0.1:3000.": "هذه الصفحة مفتوحة دون خادم الطلبات. شغّل «npm start»، ثم افتح http://127.0.0.1:3000.",
    "Veuillez saisir une adresse email valide.": "يرجى إدخال عنوان بريد إلكتروني صالح.",
    "Veuillez accepter de recevoir les actualités.": "يرجى الموافقة على تلقي الأخبار.",
    "Votre demande d’inscription est enregistrée. L’envoi des newsletters sera activé après configuration d’un service de diffusion.": "تم تسجيل طلب اشتراكك. سيبدأ إرسال النشرة بعد إعداد خدمة الإرسال.",
    "J’accepte de recevoir les actualités et offres par e-mail. Je peux retirer mon consentement à tout moment.": "أوافق على تلقي الأخبار والعروض عبر البريد الإلكتروني. يمكنني سحب موافقتي في أي وقت.",
    "Politique de confidentialité": "سياسة الخصوصية",
    "Le stockage local est indisponible. Votre panier ne sera pas conservé après fermeture du navigateur.": "التخزين المحلي غير متاح. لن تُحفظ سلتك بعد إغلاق المتصفح.",
    "La quantité maximale par article est de 20.": "الحد الأقصى لكل منتج هو 20.",
    "Le panier ne peut pas contenir plus de 30 articles.": "لا يمكن أن تحتوي السلة على أكثر من 30 منتجاً."
  });
  Object.assign(dictionaries.en, {
    "J’accepte de recevoir les actualités et offres par e-mail. Je peux retirer mon consentement à tout moment.": "I agree to receive news and offers by email. I can withdraw my consent at any time.",
    "Inscription à la newsletter": "Newsletter signup",
    "Si vous cochez la case de consentement et fournissez votre adresse e-mail, celle-ci est enregistrée afin de gérer votre demande d’inscription aux actualités et offres. Vous pouvez retirer votre consentement et demander la suppression de votre adresse en écrivant à": "If you check the consent box and provide your email address, it is stored to manage your request to receive news and offers. You may withdraw consent and request deletion by emailing",
    "Aucun e-mail de newsletter n’est envoyé tant qu’un service de diffusion n’est pas configuré.": "No newsletter emails are sent until a mailing service is configured.",
    "Conditions générales": "Terms and conditions", "de vente.": "of sale.",
    "Les présentes conditions décrivent le parcours de commande proposé sur Zone de Jeux. Les coordonnées de l’éditeur sont indiquées dans les": "These terms describe the ordering process offered by Zone de Jeux. The publisher's contact details are listed in the",
    "Les zones, délais et frais de livraison ainsi que les règles de rétractation, de remboursement et les garanties légales doivent être précisés par l’éditeur selon les produits vendus et le droit applicable avant l’ouverture effective des ventes.": "Before sales begin, the publisher must specify delivery areas, times and fees, as well as applicable withdrawal, refund and legal warranty terms.",
    "Pour toute question relative à une demande de commande, utilisez la page": "For questions about an order request, use the",
    ". Les informations légales et modalités de règlement des litiges restent à compléter par l’éditeur.": ". The publisher must complete the legal information and dispute-resolution terms.",
    "Éditeur du site": "Site publisher", "Hébergement": "Hosting", "Propriété intellectuelle": "Intellectual property",
    "Raison sociale, forme juridique, numéro d’immatriculation et responsable de publication : informations à compléter par l’éditeur avant la mise en ligne publique.": "Company name, legal form, registration number and publication manager must be provided by the publisher before public launch.",
    "Nom et coordonnées de l’hébergeur : à compléter par l’éditeur selon le prestataire retenu.": "The hosting provider's name and contact details must be added by the publisher.",
    "Les éléments graphiques, textes et contenus propres au site sont protégés par les règles applicables de propriété intellectuelle. Les marques et visuels de jeux restent la propriété de leurs ayants droit respectifs.": "Original graphics, text and site content are protected by applicable intellectual-property laws. Game trademarks and artwork remain the property of their respective rights holders.",
    "Pour toute question concernant le site, contactez-nous via la page": "For questions about this website, contact us through the",
    "Données traitées": "Data we process", "Inscription à la newsletter": "Newsletter signup",
    "Les messages envoyés via le formulaire sont reçus côté serveur et enregistrés pour permettre leur traitement et une réponse. Les demandes de commande transmises au serveur contiennent les coordonnées et les articles saisis afin de traiter la demande.": "Contact-form messages are received and stored on the server so they can be handled and answered. Order requests include the contact details and items submitted so the request can be processed.",
    "Si vous cochez la case de consentement et fournissez votre adresse e-mail, celle-ci est enregistrée afin de gérer votre demande d’inscription aux actualités et offres. Vous pouvez retirer votre consentement et demander la suppression de votre adresse en écrivant à": "If you check the consent box and provide your email address, it is stored to manage your request to receive news and offers. You may withdraw consent and request deletion by emailing",
    "Le panier, les favoris et le code promo sont conservés dans le stockage local de votre navigateur. Ces données restent sur cet appareil; vous pouvez les supprimer en effaçant les données du site dans les paramètres de votre navigateur.": "Your cart, favourites and promo code are stored in this browser's local storage on this device. You can delete them by clearing this site's data in your browser settings.",
    "Les soumissions sont conservées dans les fichiers de données privés du serveur. L’éditeur doit définir et appliquer une durée de conservation adaptée, limiter l’accès à ces données et les supprimer lorsqu’elles ne sont plus nécessaires.": "Submissions are stored in private server data files. The publisher must set an appropriate retention period, restrict access and delete the data when it is no longer needed.",
    "Selon la réglementation applicable, vous pouvez demander l’accès, la rectification ou la suppression des données vous concernant. Pour exercer vos droits, contactez": "Subject to applicable law, you may request access to, correction or deletion of your personal data. To exercise your rights, contact",
    "Identité juridique et coordonnées du responsable du traitement : à compléter par l’éditeur avant la mise en production.": "The publisher must provide the data controller's legal identity and contact details before launch."
  });
  Object.assign(dictionaries.ar, {
    "J’accepte de recevoir les actualités et offres par e-mail. Je peux retirer mon consentement à tout moment.": "أوافق على تلقي الأخبار والعروض عبر البريد الإلكتروني. يمكنني سحب موافقتي في أي وقت.",
    "Inscription à la newsletter": "الاشتراك في النشرة الإخبارية",
    "Si vous cochez la case de consentement et fournissez votre adresse e-mail, celle-ci est enregistrée afin de gérer votre demande d’inscription aux actualités et offres. Vous pouvez retirer votre consentement et demander la suppression de votre adresse en écrivant à": "إذا وافقت وأدخلت بريدك الإلكتروني فسيُحفظ لمعالجة طلب الاشتراك في الأخبار والعروض. يمكنك سحب موافقتك وطلب حذف عنوانك عبر مراسلتنا على",
    "Aucun e-mail de newsletter n’est envoyé tant qu’un service de diffusion n’est pas configuré.": "لا تُرسل رسائل النشرة الإخبارية حتى يتم إعداد خدمة إرسال.",
    "Conditions générales": "الشروط العامة", "de vente.": "للبيع.",
    "Les présentes conditions décrivent le parcours de commande proposé sur Zone de Jeux. Les coordonnées de l’éditeur sont indiquées dans les": "توضح هذه الشروط خطوات الطلب عبر Zone de Jeux. بيانات الناشر متاحة في",
    "Les zones, délais et frais de livraison ainsi que les règles de rétractation, de remboursement et les garanties légales doivent être précisés par l’éditeur selon les produits vendus et le droit applicable avant l’ouverture effective des ventes.": "على الناشر تحديد مناطق التوصيل ومدته وتكاليفه وشروط الإلغاء والاسترداد والضمانات القانونية وفق المنتجات والقانون المعمول به قبل بدء البيع.",
    "Pour toute question relative à une demande de commande, utilisez la page": "للاستفسار عن طلب، استخدم صفحة",
    ". Les informations légales et modalités de règlement des litiges restent à compléter par l’éditeur.": ". على الناشر استكمال المعلومات القانونية وإجراءات تسوية النزاعات.",
    "Éditeur du site": "ناشر الموقع", "Hébergement": "الاستضافة", "Propriété intellectuelle": "الملكية الفكرية",
    "Raison sociale, forme juridique, numéro d’immatriculation et responsable de publication : informations à compléter par l’éditeur avant la mise en ligne publique.": "على الناشر إضافة اسم الشركة وشكلها القانوني ورقم تسجيلها واسم مسؤول النشر قبل إطلاق الموقع للعامة.",
    "Nom et coordonnées de l’hébergeur : à compléter par l’éditeur selon le prestataire retenu.": "على الناشر إضافة اسم شركة الاستضافة وبيانات الاتصال بها.",
    "Les éléments graphiques, textes et contenus propres au site sont protégés par les règles applicables de propriété intellectuelle. Les marques et visuels de jeux restent la propriété de leurs ayants droit respectifs.": "تخضع الرسومات والنصوص والمحتويات الخاصة بالموقع لقوانين الملكية الفكرية. وتبقى العلامات التجارية وصور الألعاب ملكاً لأصحاب الحقوق.",
    "Pour toute question concernant le site, contactez-nous via la page": "للاستفسار عن الموقع، تواصل معنا عبر صفحة",
    "Données traitées": "البيانات التي نعالجها", "Inscription à la newsletter": "الاشتراك في النشرة الإخبارية",
    "Les messages envoyés via le formulaire sont reçus côté serveur et enregistrés pour permettre leur traitement et une réponse. Les demandes de commande transmises au serveur contiennent les coordonnées et les articles saisis afin de traiter la demande.": "تصل رسائل نموذج الاتصال إلى الخادم وتُحفظ لمعالجتها والرد عليها. وتتضمن طلبات الشراء بيانات الاتصال والمنتجات المدخلة لمعالجة الطلب.",
    "Si vous cochez la case de consentement et fournissez votre adresse e-mail, celle-ci est enregistrée afin de gérer votre demande d’inscription aux actualités et offres. Vous pouvez retirer votre consentement et demander la suppression de votre adresse en écrivant à": "إذا وافقت وأدخلت بريدك الإلكتروني فسيُحفظ لمعالجة طلب الاشتراك في الأخبار والعروض. يمكنك سحب موافقتك وطلب حذف عنوانك بمراسلتنا على",
    "Le panier, les favoris et le code promo sont conservés dans le stockage local de votre navigateur. Ces données restent sur cet appareil; vous pouvez les supprimer en effaçant les données du site dans les paramètres de votre navigateur.": "تُحفظ السلة والمفضلة ورمز الخصم في التخزين المحلي للمتصفح على هذا الجهاز. يمكنك حذفها بمسح بيانات الموقع من إعدادات المتصفح.",
    "Les soumissions sont conservées dans les fichiers de données privés du serveur. L’éditeur doit définir et appliquer une durée de conservation adaptée, limiter l’accès à ces données et les supprimer lorsqu’elles ne sont plus nécessaires.": "تُحفظ البيانات المرسلة في ملفات خاصة على الخادم. على الناشر تحديد مدة الاحتفاظ المناسبة وتقييد الوصول وحذف البيانات عند انتفاء الحاجة إليها.",
    "Selon la réglementation applicable, vous pouvez demander l’accès, la rectification ou la suppression des données vous concernant. Pour exercer vos droits, contactez": "وفقاً للقوانين المعمول بها، يمكنك طلب الوصول إلى بياناتك أو تصحيحها أو حذفها. لممارسة حقوقك، تواصل مع",
    "Identité juridique et coordonnées du responsable du traitement : à compléter par l’éditeur avant la mise en production.": "على الناشر إضافة الهوية القانونية وبيانات الاتصال بمسؤول معالجة البيانات قبل إطلاق الموقع."
  });

  Object.assign(dictionaries.en, {
    "Zone de Jeux — accueil": "Zone de Jeux — home", "Mentions": "Legal", "légales.": "notice.",
    "mentions légales": "legal notice", "Politique de": "Privacy", "confidentialité.": "policy.",
    "Données personnelles": "Personal data", "Tous droits réservés.": "All rights reserved.",
    "Play beyond limits.": "Play beyond limits.",
    "Le panier est conservé dans le stockage local de votre navigateur.": "Your cart is stored in this browser's local storage.",
    "Aucun paiement en ligne n’est effectué sur ce site. Les modalités de règlement vous seront communiquées après confirmation.": "No online payment is processed on this site. Payment instructions will be provided after confirmation.",
    "Zone de Jeux. Adresse de contact : Quartier Wilaya, Tétouan 93000, Maroc. E-mail :": "Zone de Jeux. Contact address: Wilaya district, Tetouan 93000, Morocco. Email:",
    ". Téléphone :": ". Phone:",
    "page Contact": "contact page",
    "Raison sociale, forme juridique, numéro d’immatriculation et responsable de publication :": "Company name, legal form, registration number and publication manager:",
    "informations à compléter par l’éditeur avant la mise en ligne publique.": "must be provided by the publisher before public launch.",
    "Aucun e-mail de newsletter n’est envoyé tant qu’un service de diffusion n’est pas configuré.": "No newsletter emails are sent until a mailing service is configured.",
    "Pour toute question relative à une demande de commande, utilisez la": "For questions about an order request, use the",
    "Pour toute question concernant le site, contactez-nous via la": "For questions about this website, contact us through the",
    ". Aucun e-mail de newsletter n’est envoyé tant qu’un service de diffusion n’est pas configuré.": ". No newsletter emails are sent until a mailing service is configured."
  });
  Object.assign(dictionaries.ar, {
    "Zone de Jeux — accueil": "الصفحة الرئيسية — Zone de Jeux", "Mentions": "إشعار", "légales.": "قانوني.",
    "mentions légales": "الإشعار القانوني", "Politique de": "سياسة", "confidentialité.": "الخصوصية.",
    "Données personnelles": "البيانات الشخصية", "Tous droits réservés.": "جميع الحقوق محفوظة.",
    "Play beyond limits.": "العب بلا حدود.",
    "Le panier est conservé dans le stockage local de votre navigateur.": "تُحفظ سلتك في التخزين المحلي لهذا المتصفح.",
    "Aucun paiement en ligne n’est effectué sur ce site. Les modalités de règlement vous seront communiquées après confirmation.": "لا تتم معالجة الدفع عبر الإنترنت في هذا الموقع. سنرسل لك تعليمات الدفع بعد التأكيد.",
    "Zone de Jeux. Adresse de contact : Quartier Wilaya, Tétouan 93000, Maroc. E-mail :": "Zone de Jeux. عنوان الاتصال: حي الولاية، تطوان 93000، المغرب. البريد الإلكتروني:",
    ". Téléphone :": ". الهاتف:",
    "page Contact": "صفحة الاتصال",
    "Raison sociale, forme juridique, numéro d’immatriculation et responsable de publication :": "اسم الشركة وشكلها القانوني ورقم تسجيلها ومسؤول النشر:",
    "informations à compléter par l’éditeur avant la mise en ligne publique.": "على الناشر استكمال هذه المعلومات قبل إطلاق الموقع للعامة.",
    "Aucun e-mail de newsletter n’est envoyé tant qu’un service de diffusion n’est pas configuré.": "لا تُرسل رسائل النشرة الإخبارية حتى يتم إعداد خدمة إرسال.",
    "Pour toute question relative à une demande de commande, utilisez la": "للاستفسار عن طلب، استخدم",
    "Pour toute question concernant le site, contactez-nous via la": "للاستفسار عن الموقع، تواصل معنا عبر",
    ". Aucun e-mail de newsletter n’est envoyé tant qu’un service de diffusion n’est pas configuré.": ". لا تُرسل رسائل النشرة الإخبارية حتى يتم إعداد خدمة إرسال."
  });
  Object.assign(dictionaries.en, {
    "Projet portfolio": "Portfolio project",
    "Mentions légales de la démo": "Demo information", "Conditions de la démo": "Demo terms",
    "Informations": "Information", "sur la démo.": "about the demo.",
    "Zone de Jeux est un projet de démonstration destiné à un portfolio, pas une boutique active. Aucune vente, commande réelle ou livraison n’est proposée.": "Zone de Jeux is a portfolio demonstration project, not an active store. No real sales, orders or deliveries are offered.",
    "Contact du projet": "Project contact",
    "Adresse : Quartier Wilaya, Tétouan 93000, Maroc. E-mail :": "Address: Wilaya district, Tetouan 93000, Morocco. Email:",
    ". Téléphone :": ". Phone:",
    "Le projet est présenté localement et n’a pas de site public ni d’hébergeur configuré.": "The project is presented locally and has no public website or configured hosting provider.",
    "Ces informations décrivent uniquement le prototype et ne constituent pas les mentions légales d’une activité commerciale.": "This information describes the prototype only and is not the legal notice for a commercial business.",
    "Conditions de la": "Demo terms",
    "Cette page explique l’utilisation du prototype Zone de Jeux. Il s’agit d’un projet de portfolio, pas d’une boutique en activité.": "This page explains how to use the Zone de Jeux prototype. It is a portfolio project, not an active store.",
    "Catalogue et prix": "Catalogue and prices",
    "Les jeux, prix en euros et réductions affichés sont des exemples destinés à illustrer l’interface. Ils ne constituent pas une offre de vente ni une indication de stock.": "The games, euro prices and discounts are examples for demonstrating the interface. They are not an offer for sale or an indication of stock.",
    "Parcours de commande": "Checkout flow",
    "Le panier et le checkout servent uniquement à tester l’expérience. La confirmation crée une référence de simulation en mémoire; aucune commande réelle n’est envoyée ou enregistrée.": "The cart and checkout are for testing the experience only. Confirmation creates a temporary demo reference; no real order is sent or stored.",
    "Paiement et livraison": "Payment and delivery",
    "Les choix « paiement à la livraison » et « virement bancaire » sont fictifs. Aucun paiement n’est demandé ou traité et aucun produit n’est livré.": "The cash-on-delivery and bank-transfer choices are fictional. No payment is requested or processed and no products are delivered.",
    "Utilisation des contenus": "Use of content",
    "Les marques et visuels de jeux restent la propriété de leurs ayants droit respectifs. Ces conditions de démonstration ne remplacent pas des conditions générales de vente pour une activité commerciale.": "Game trademarks and artwork remain the property of their respective rights holders. These demo terms are not a substitute for terms of sale for a commercial business.",
    "Pour contacter le propriétaire du projet, écrivez à": "To contact the project owner, email",
    "Formulaires de démonstration": "Demo forms",
    "Le formulaire de contact transmet temporairement les champs au serveur local afin de valider le parcours, puis le serveur les supprime sans les enregistrer ni les envoyer par e-mail. N’utilisez pas de vraies informations personnelles dans cette démo.": "The contact form temporarily sends its fields to the local server to validate the flow, then discards them without storing or emailing them. Do not use real personal information in this demo.",
    "Commandes et paiement": "Orders and payment",
    "Le checkout ne demande aucune coordonnée personnelle. Il calcule un total et génère une référence de simulation en mémoire; aucune commande ni donnée de paiement n’est conservée. Aucun paiement réel n’est traité.": "Checkout does not ask for personal details. It calculates a total and generates a temporary demo reference; no order or payment details are retained. No real payment is processed.",
    "La newsletter est inactive. Le site ne demande ni ne collecte d’adresse e-mail pour s’y inscrire et aucun message marketing n’est envoyé.": "The newsletter is inactive. The site does not ask for or collect an email address, and no marketing messages are sent.",
    "Stockage local": "Local storage",
    "Le panier, les favoris, la langue et le code promo sont conservés dans le stockage local de votre navigateur, sur cet appareil. Vous pouvez les supprimer en effaçant les données du site dans les paramètres de votre navigateur.": "Your cart, favourites, language and promo code are stored in this browser's local storage on this device. You can delete them by clearing this site's data in your browser settings.",
    "Pour toute question sur ce projet, contactez le propriétaire à l’adresse": "For questions about this project, contact the owner at",
    "Tester le": "Try the", "checkout.": "checkout.",
    "Parcourez une simulation de commande. Aucune vente ni aucun paiement réel n’a lieu.": "Try a simulated checkout. No real sale or payment takes place.",
    "Simulation de commande": "Checkout simulation", "Moyen de paiement simulé": "Simulated payment method",
    "Paiement à la livraison (démo)": "Cash on delivery (demo)", "Virement bancaire (démo)": "Bank transfer (demo)",
    "Aucune coordonnée personnelle n’est demandée, envoyée ou enregistrée.": "No personal details are requested, sent or stored.",
    "Le moyen de paiement est uniquement illustratif. Aucun paiement ne sera demandé ou traité.": "Payment methods are for illustration only. No payment will be requested or processed.",
    "J’ai lu les": "I have read the", "conditions de la démo": "demo terms",
    "Le panier reste dans le stockage local de ce navigateur jusqu’à ce que vous l’effaciez.": "Your cart stays in this browser's local storage until you clear it.",
    "Simulation terminée": "Simulation complete",
    "Aucune commande réelle n’a été créée, envoyée ou enregistrée. Aucun paiement n’a été effectué.": "No real order was created, sent or stored. No payment was made.",
    "Référence de démo": "Demo reference",
    "Le serveur n’a pas confirmé le mode démo.": "The server did not confirm demo mode.",
    "Le formulaire montre le traitement côté serveur, mais aucun message n’est envoyé ni enregistré. Pour nous écrire, utilisez l’adresse e-mail ci-dessus.": "The form demonstrates server-side validation, but no message is sent or stored. To contact us, use the email address above.",
    "Démo terminée": "Demo complete",
    "Le serveur a validé le formulaire, puis a supprimé son contenu. Aucun message n’a été envoyé ou enregistré.": "The server validated the form and then discarded its contents. No message was sent or stored.",
    "Tester à nouveau": "Try again",
    "Une question, un bug à signaler ou une suggestion ? Écrivez-nous à l’adresse de contact indiquée.": "Have a question, bug report or suggestion? Write to the contact address listed.",
    "Le checkout simule le paiement à la livraison ou le virement bancaire. Aucun paiement réel n’est demandé ou traité.": "Checkout simulates cash on delivery or bank transfer. No real payment is requested or processed.",
    "Saisissez ZONE10 dans le champ code promo pour voir une réduction simulée de 10 %. Ce n’est pas une offre commerciale réelle.": "Enter ZONE10 in the promo-code field to see a simulated 10% discount. This is not a real commercial offer.",
    "Le formulaire montre une validation côté serveur mais n’envoie ni n’enregistre les messages. Pour contacter le propriétaire du projet, utilisez l’adresse e-mail indiquée sur la page Contact.": "The form demonstrates server-side validation but does not send or store messages. To contact the project owner, use the email address on the Contact page.",
    "Newsletter inactive.": "Newsletter inactive.",
    "Un prototype portfolio pour découvrir un catalogue gaming et tester un checkout simulé.": "A portfolio prototype for exploring a gaming catalogue and testing a simulated checkout.",
    "Cette démo ne collecte pas de données personnelles.": "This demo does not collect personal data."
  });
  Object.assign(dictionaries.ar, {
    "Projet portfolio": "مشروع للملف المهني",
    "Mentions légales de la démo": "معلومات العرض التجريبي", "Conditions de la démo": "شروط العرض التجريبي",
    "Informations": "معلومات", "sur la démo.": "حول العرض التجريبي.",
    "Zone de Jeux est un projet de démonstration destiné à un portfolio, pas une boutique active. Aucune vente, commande réelle ou livraison n’est proposée.": "Zone de Jeux مشروع تجريبي للملف المهني وليس متجراً نشطاً. لا توجد مبيعات أو طلبات حقيقية أو عمليات توصيل.",
    "Contact du projet": "التواصل بشأن المشروع",
    "Adresse : Quartier Wilaya, Tétouan 93000, Maroc. E-mail :": "العنوان: حي الولاية، تطوان 93000، المغرب. البريد الإلكتروني:",
    ". Téléphone :": ". الهاتف:",
    "Le projet est présenté localement et n’a pas de site public ni d’hébergeur configuré.": "يُعرض المشروع محلياً ولا يملك موقعاً عاماً أو استضافة مُعدة.",
    "Ces informations décrivent uniquement le prototype et ne constituent pas les mentions légales d’une activité commerciale.": "تصف هذه المعلومات النموذج التجريبي فقط ولا تُعد إشعاراً قانونياً لنشاط تجاري.",
    "Conditions de la": "شروط",
    "Cette page explique l’utilisation du prototype Zone de Jeux. Il s’agit d’un projet de portfolio, pas d’une boutique en activité.": "توضح هذه الصفحة كيفية استخدام نموذج Zone de Jeux. إنه مشروع للملف المهني وليس متجراً نشطاً.",
    "Catalogue et prix": "الكتالوج والأسعار",
    "Les jeux, prix en euros et réductions affichés sont des exemples destinés à illustrer l’interface. Ils ne constituent pas une offre de vente ni une indication de stock.": "الألعاب والأسعار باليورو والخصومات المعروضة أمثلة لتوضيح الواجهة وليست عرضاً للبيع أو دليلاً على توفر المنتجات.",
    "Parcours de commande": "خطوات الطلب",
    "Le panier et le checkout servent uniquement à tester l’expérience. La confirmation crée une référence de simulation en mémoire; aucune commande réelle n’est envoyée ou enregistrée.": "السلة وإتمام الطلب مخصصان لاختبار التجربة فقط. ينشئ التأكيد مرجعاً تجريبياً مؤقتاً؛ ولا يُرسل أو يُحفظ أي طلب حقيقي.",
    "Paiement et livraison": "الدفع والتوصيل",
    "Les choix « paiement à la livraison » et « virement bancaire » sont fictifs. Aucun paiement n’est demandé ou traité et aucun produit n’est livré.": "خيارات الدفع عند الاستلام والتحويل البنكي وهمية. لا يُطلب أو يُعالج أي دفع ولا يتم توصيل أي منتج.",
    "Utilisation des contenus": "استخدام المحتوى",
    "Les marques et visuels de jeux restent la propriété de leurs ayants droit respectifs. Ces conditions de démonstration ne remplacent pas des conditions générales de vente pour une activité commerciale.": "تبقى العلامات التجارية وصور الألعاب ملكاً لأصحاب الحقوق. ولا تحل شروط العرض التجريبي محل شروط البيع لنشاط تجاري.",
    "Pour contacter le propriétaire du projet, écrivez à": "للتواصل مع صاحب المشروع، راسله على",
    "Formulaires de démonstration": "نماذج تجريبية",
    "Le formulaire de contact transmet temporairement les champs au serveur local afin de valider le parcours, puis le serveur les supprime sans les enregistrer ni les envoyer par e-mail. N’utilisez pas de vraies informations personnelles dans cette démo.": "يرسل نموذج الاتصال الحقول مؤقتاً إلى الخادم المحلي للتحقق من المسار، ثم يحذفها دون حفظها أو إرسالها بالبريد. لا تستخدم معلومات شخصية حقيقية في هذا العرض.",
    "Commandes et paiement": "الطلبات والدفع",
    "Le checkout ne demande aucune coordonnée personnelle. Il calcule un total et génère une référence de simulation en mémoire; aucune commande ni donnée de paiement n’est conservée. Aucun paiement réel n’est traité.": "لا يطلب إتمام الطلب بيانات شخصية. يحسب الإجمالي وينشئ مرجعاً تجريبياً مؤقتاً؛ ولا تُحفظ أي طلبات أو بيانات دفع. لا تتم معالجة أي دفعة حقيقية.",
    "La newsletter est inactive. Le site ne demande ni ne collecte d’adresse e-mail pour s’y inscrire et aucun message marketing n’est envoyé.": "النشرة الإخبارية غير مفعلة. لا يطلب الموقع أو يجمع بريداً إلكترونياً للاشتراك ولا يرسل رسائل تسويقية.",
    "Stockage local": "التخزين المحلي",
    "Le panier, les favoris, la langue et le code promo sont conservés dans le stockage local de votre navigateur, sur cet appareil. Vous pouvez les supprimer en effaçant les données du site dans les paramètres de votre navigateur.": "تُحفظ السلة والمفضلة واللغة ورمز الخصم في التخزين المحلي للمتصفح على هذا الجهاز. يمكنك حذفها بمسح بيانات الموقع من إعدادات المتصفح.",
    "Pour toute question sur ce projet, contactez le propriétaire à l’adresse": "للاستفسار عن المشروع، تواصل مع صاحبه عبر",
    "Tester le": "جرّب",
    "checkout.": "إتمام الطلب.",
    "Parcourez une simulation de commande. Aucune vente ni aucun paiement réel n’a lieu.": "جرّب محاكاة الطلب. لا توجد مبيعات أو مدفوعات حقيقية.",
    "Simulation de commande": "محاكاة الطلب", "Moyen de paiement simulé": "طريقة دفع تجريبية",
    "Paiement à la livraison (démo)": "الدفع عند الاستلام (تجريبي)", "Virement bancaire (démo)": "تحويل بنكي (تجريبي)",
    "Aucune coordonnée personnelle n’est demandée, envoyée ou enregistrée.": "لا تُطلب أو تُرسل أو تُحفظ أي بيانات شخصية.",
    "Le moyen de paiement est uniquement illustratif. Aucun paiement ne sera demandé ou traité.": "طريقة الدفع للعرض فقط. لن يُطلب أو يُعالج أي دفع.",
    "J’ai lu les": "قرأت", "conditions de la démo": "شروط العرض التجريبي",
    "Le panier reste dans le stockage local de ce navigateur jusqu’à ce que vous l’effaciez.": "تبقى السلة في التخزين المحلي لهذا المتصفح حتى تمسحها.",
    "Simulation terminée": "اكتملت المحاكاة",
    "Aucune commande réelle n’a été créée, envoyée ou enregistrée. Aucun paiement n’a été effectué.": "لم يُنشأ أو يُرسل أو يُحفظ أي طلب حقيقي. ولم تتم أي عملية دفع.",
    "Référence de démo": "الرقم المرجعي التجريبي",
    "Le serveur n’a pas confirmé le mode démo.": "لم يؤكد الخادم الوضع التجريبي.",
    "Le formulaire montre le traitement côté serveur, mais aucun message n’est envoyé ni enregistré. Pour nous écrire, utilisez l’adresse e-mail ci-dessus.": "يوضح النموذج التحقق عبر الخادم، لكن لا تُرسل أو تُحفظ أي رسالة. للتواصل معنا استخدم البريد الإلكتروني أعلاه.",
    "Démo terminée": "اكتمل العرض التجريبي",
    "Le serveur a validé le formulaire, puis a supprimé son contenu. Aucun message n’a été envoyé ou enregistré.": "تحقق الخادم من النموذج ثم حذف محتواه. لم تُرسل أو تُحفظ أي رسالة.",
    "Tester à nouveau": "جرّب مرة أخرى",
    "Une question, un bug à signaler ou une suggestion ? Écrivez-nous à l’adresse de contact indiquée.": "لديك سؤال أو مشكلة أو اقتراح؟ راسلنا عبر عنوان الاتصال المذكور.",
    "Le checkout simule le paiement à la livraison ou le virement bancaire. Aucun paiement réel n’est demandé ou traité.": "يحاكي إتمام الطلب الدفع عند الاستلام أو التحويل البنكي. لا يُطلب أو يُعالج أي دفع حقيقي.",
    "Saisissez ZONE10 dans le champ code promo pour voir une réduction simulée de 10 %. Ce n’est pas une offre commerciale réelle.": "أدخل ZONE10 في خانة الخصم لمشاهدة خصم تجريبي بنسبة 10٪. هذا ليس عرضاً تجارياً حقيقياً.",
    "Le formulaire montre une validation côté serveur mais n’envoie ni n’enregistre les messages. Pour contacter le propriétaire du projet, utilisez l’adresse e-mail indiquée sur la page Contact.": "يوضح النموذج التحقق عبر الخادم لكنه لا يرسل أو يحفظ الرسائل. للتواصل مع صاحب المشروع استخدم البريد الإلكتروني في صفحة الاتصال.",
    "Newsletter": "النشرة الإخبارية", "inactive.": "غير مفعلة.",
    "Un prototype portfolio pour découvrir un catalogue gaming et tester un checkout simulé.": "نموذج للملف المهني لاستكشاف كتالوج ألعاب وتجربة إتمام طلب تجريبي.",
    "Cette démo ne collecte pas de données personnelles.": "هذا العرض التجريبي لا يجمع بيانات شخصية."
  });
  Object.assign(dictionaries.en, {
    "Commande": "Order", "Finaliser": "Complete", "votre commande.": "your order.",
    "Envoyez une demande de commande de test. Aucun paiement ne sera traité ni produit livré.": "Submit a test order request. No payment will be processed and no product will be delivered.",
    "Vos coordonnées": "Your details",
    "Nom complet": "Full name", "Adresse e-mail": "Email address", "Adresse": "Address",
    "Moyen de paiement souhaité": "Preferred payment method",
    "Le mode de paiement est seulement indiqué dans l’e-mail; aucun paiement ne sera demandé ou traité.": "Your selected payment method is included in the email only. No payment will be requested or processed.",
    "conditions de la commande de test": "test order terms",
    "politique de confidentialité": "privacy policy",
    "et confirme avoir lu la": "and confirm that I have read the",
    "Envoyer la demande de commande": "Send order request",
    "Demande envoyée": "Request sent",
    "Votre demande de test a été envoyée par e-mail. Aucune vente, aucun paiement ni aucune livraison n’aura lieu.": "Your test request was emailed. No sale, payment or delivery will take place.",
    "Référence": "Reference",
    "Le serveur n’a pas confirmé l’envoi de l’e-mail.": "The server did not confirm that the email was sent.",
    "L’envoi des e-mails de commande n’est pas configuré. Consultez LISEZ-MOI.txt.": "Order email is not configured. See LISEZ-MOI.txt.",
    "Impossible de joindre le service d’e-mail. Réessayez plus tard.": "The email service could not be reached. Please try again later.",
    "Le service d’e-mail a renvoyé une réponse invalide.": "The email service returned an invalid response.",
    "Resend n’a pas accepté l’e-mail. Vérifiez la clé API et les adresses configurées.": "Resend rejected the email. Check the API key and configured addresses.",
    "Veuillez vérifier vos coordonnées.": "Please check your contact details.",
    "Le checkout collecte les coordonnées et envoie un e-mail récapitulatif au propriétaire du portfolio pour tester le parcours. La demande n’est pas une vente, n’est pas sauvegardée dans le serveur et ne déclenche ni paiement ni livraison. Utilisez des informations fictives pour tout essai.": "Checkout collects your details and emails a summary to the portfolio owner to test the flow. This is not a sale, the request is not stored on the server, and no payment or delivery is triggered. Use fictional details for testing.",
    "Le checkout demande le nom, l’adresse e-mail, le téléphone et l’adresse du client. Après validation, ces informations, les articles et le total sont envoyés via Resend à obakkali241@gmail.com. Elles ne sont pas enregistrées dans les fichiers de ce serveur. Resend traite les données transmises selon ses propres conditions et règles de confidentialité. Ce parcours sert uniquement aux tests du portfolio : utilisez des informations fictives, pas de vraies données personnelles.": "Checkout asks for the customer's name, email, phone and address. After validation, these details, the items and total are emailed via Resend to obakkali241@gmail.com. They are not saved to this server's files. Resend processes the data under its own terms and privacy policy. This flow is for portfolio testing only: use fictional details, not real personal information.",
    "Le moyen de paiement choisi figure dans l’e-mail de test, mais aucun paiement n’est demandé ou traité et aucun produit n’est livré.": "The selected payment method appears in the test email, but no payment is requested or processed and no product is delivered."
  });
  Object.assign(dictionaries.ar, {
    "Commande": "الطلب", "Finaliser": "أكمل", "votre commande.": "طلبك.",
    "Envoyez une demande de commande de test. Aucun paiement ne sera traité ni produit livré.": "أرسل طلباً تجريبياً. لن تتم معالجة أي دفعة أو توصيل أي منتج.",
    "Vos coordonnées": "بياناتك",
    "Nom complet": "الاسم الكامل", "Adresse e-mail": "البريد الإلكتروني", "Adresse": "العنوان",
    "Moyen de paiement souhaité": "طريقة الدفع المفضلة",
    "Le mode de paiement est seulement indiqué dans l’e-mail; aucun paiement ne sera demandé ou traité.": "ستُذكر طريقة الدفع المختارة في البريد فقط. لن يُطلب أو يُعالج أي دفع.",
    "conditions de la commande de test": "شروط الطلب التجريبي",
    "politique de confidentialité": "سياسة الخصوصية",
    "et confirme avoir lu la": "وأؤكد أنني قرأت",
    "Envoyer la demande de commande": "إرسال طلب الشراء",
    "Demande envoyée": "تم إرسال الطلب",
    "Votre demande de test a été envoyée par e-mail. Aucune vente, aucun paiement ni aucune livraison n’aura lieu.": "أُرسل طلب الاختبار عبر البريد الإلكتروني. لن تحدث أي عملية بيع أو دفع أو توصيل.",
    "Référence": "المرجع",
    "Le serveur n’a pas confirmé l’envoi de l’e-mail.": "لم يؤكد الخادم إرسال البريد الإلكتروني.",
    "L’envoi des e-mails de commande n’est pas configuré. Consultez LISEZ-MOI.txt.": "إرسال طلبات الشراء بالبريد غير مُعد. راجع LISEZ-MOI.txt.",
    "Impossible de joindre le service d’e-mail. Réessayez plus tard.": "تعذر الاتصال بخدمة البريد الإلكتروني. حاول لاحقاً.",
    "Le service d’e-mail a renvoyé une réponse invalide.": "أعادت خدمة البريد الإلكتروني استجابة غير صالحة.",
    "Resend n’a pas accepté l’e-mail. Vérifiez la clé API et les adresses configurées.": "لم تقبل Resend البريد الإلكتروني. تحقق من مفتاح API والعناوين المُعدة.",
    "Veuillez vérifier vos coordonnées.": "يرجى التحقق من بيانات الاتصال.",
    "Le checkout collecte les coordonnées et envoie un e-mail récapitulatif au propriétaire du portfolio pour tester le parcours. La demande n’est pas une vente, n’est pas sauvegardée dans le serveur et ne déclenche ni paiement ni livraison. Utilisez des informations fictives pour tout essai.": "يجمع إتمام الطلب بياناتك ويرسل ملخصاً عبر البريد إلى صاحب المشروع لاختبار المسار. هذا ليس بيعاً، ولا يُحفظ الطلب على الخادم ولا ينتج عنه دفع أو توصيل. استخدم بيانات وهمية للاختبار.",
    "Le checkout demande le nom, l’adresse e-mail, le téléphone et l’adresse du client. Après validation, ces informations, les articles et le total sont envoyés via Resend à obakkali241@gmail.com. Elles ne sont pas enregistrées dans les fichiers de ce serveur. Resend traite les données transmises selon ses propres conditions et règles de confidentialité. Ce parcours sert uniquement aux tests du portfolio : utilisez des informations fictives, pas de vraies données personnelles.": "يطلب إتمام الطلب الاسم والبريد والهاتف والعنوان. بعد التحقق، تُرسل هذه البيانات والمنتجات والإجمالي عبر Resend إلى obakkali241@gmail.com. لا تُحفظ في ملفات هذا الخادم. تعالج Resend البيانات وفق شروطها وسياسة الخصوصية الخاصة بها. هذا المسار لاختبارات المشروع فقط؛ استخدم بيانات وهمية وليس معلومات شخصية حقيقية.",
    "Le moyen de paiement choisi figure dans l’e-mail de test, mais aucun paiement n’est demandé ou traité et aucun produit n’est livré.": "ستظهر طريقة الدفع المختارة في رسالة الاختبار، لكن لن يُطلب أو يُعالج أي دفع ولن يتم توصيل أي منتج."
  });
  Object.assign(dictionaries.en, {
    "La newsletter n’est pas activée dans cette démo. Aucune adresse e-mail n’est demandée, collectée ou enregistrée.": "The newsletter is disabled in this demo. No email address is requested, collected or stored.",
    "Confidentialité de la": "Demo privacy",
    "Vérifiez vos articles et choisissez votre mode de paiement.": "Review your items and choose a simulated payment method.",
    "Les jeux, prix en euros et réductions affichés sont des exemples destinés à illustrer l’interface. Ils ne constituent pas une offre de vente ni une indication de stock.": "The games, euro prices and discounts are examples for demonstrating the interface. They are not an offer for sale or an indication of stock.",
    "Conditions de la démo.": "Demo terms",
    "Confidentialité de la démo.": "Demo privacy notice",
    "Discover": "Discover", "your next": "your next", "game.": "game.",
    "YOUR GAMING UNIVERSE": "YOUR GAMING UNIVERSE",
    "Gaming store": "Gaming store", "Find your next game": "Find your next game",
    "Play": "Play", "Compete": "Compete", "Repeat": "Repeat"
  });
  Object.assign(dictionaries.ar, {
    "La newsletter n’est pas activée dans cette démo. Aucune adresse e-mail n’est demandée, collectée ou enregistrée.": "النشرة الإخبارية غير مفعلة في هذا العرض. لا يُطلب أو يُجمع أو يُحفظ أي بريد إلكتروني.",
    "Confidentialité de la": "خصوصية",
    "Vérifiez vos articles et choisissez votre mode de paiement.": "راجع المنتجات واختر طريقة دفع تجريبية.",
    "Conditions de la démo.": "شروط الاستخدام التجريبي",
    "Confidentialité de la démo.": "إشعار خصوصية العرض التجريبي",
    "Discover": "اكتشف", "your next": "لعبتك", "game.": "القادمة.",
    "YOUR GAMING UNIVERSE": "عالمك للألعاب",
    "Gaming store": "متجر ألعاب", "Find your next game": "اكتشف لعبتك القادمة",
    "Play": "العب", "Compete": "نافس", "Repeat": "كرر اللعب"
  });

  let language = "fr";
  try {
    const saved = localStorage.getItem("zj-language");
    if (saved && ["fr", "en", "ar"].includes(saved)) language = saved;
  } catch {}

  const pageTitles = {
    en: { home: "Zone de Jeux — Your gaming universe", about: "About — Zone de Jeux", contact: "Contact — Zone de Jeux", checkout: "Order request — Zone de Jeux", "legal-notice": "Demo information — Zone de Jeux", terms: "Demo terms — Zone de Jeux", privacy: "Demo privacy — Zone de Jeux", game: "Game — Zone de Jeux" },
    ar: { home: "Zone de Jeux — عالمك للألعاب", about: "من نحن — Zone de Jeux", contact: "اتصل بنا — Zone de Jeux", checkout: "طلب شراء — Zone de Jeux", "legal-notice": "معلومات العرض التجريبي — Zone de Jeux", terms: "شروط العرض التجريبي — Zone de Jeux", privacy: "خصوصية العرض التجريبي — Zone de Jeux", game: "لعبة — Zone de Jeux" }
  };
  const pageDescriptions = {
    en: {
      home: "Explore the Zone de Jeux gaming portfolio prototype, including a catalogue, cart and simulated checkout.",
      about: "Discover the concept behind the Zone de Jeux gaming portfolio prototype.",
      contact: "Find the project contact details and try server-side form validation in the Zone de Jeux demo.",
      checkout: "Send a test order request to Zone de Jeux. No payment or delivery takes place.",
      "legal-notice": "Project information for the Zone de Jeux portfolio demonstration.",
      terms: "Conditions for using the Zone de Jeux portfolio demo. No real sales are offered.",
      privacy: "Privacy information for demo forms and local browser storage.",
      game: "Explore a sample game page in the Zone de Jeux portfolio prototype."
    },
    ar: {
      home: "استكشف نموذج Zone de Jeux للملف المهني، بما في ذلك الكتالوج والسلة وإتمام الطلب التجريبي.",
      about: "اكتشف فكرة نموذج Zone de Jeux للألعاب المخصص للملف المهني.",
      contact: "بيانات التواصل وتجربة التحقق من النموذج عبر الخادم في عرض Zone de Jeux.",
      checkout: "أرسل طلباً تجريبياً إلى Zone de Jeux. لا توجد مدفوعات أو عمليات توصيل.",
      "legal-notice": "معلومات عن مشروع Zone de Jeux التجريبي للملف المهني.",
      terms: "شروط استخدام عرض Zone de Jeux. لا توجد مبيعات حقيقية.",
      privacy: "معلومات الخصوصية للنماذج التجريبية والتخزين المحلي في المتصفح.",
      game: "استكشف صفحة لعبة نموذجية في مشروع Zone de Jeux للملف المهني."
    }
  };
  const gameCopy = {
    en: {
      hogwarts: ["RPG / Adventure", "Your magical adventure begins at Hogwarts.", "Enter an open magical world inspired by the Harry Potter universe. Become a Hogwarts student in the 19th century, master spells, brew potions and explore mysterious places as you shape your own destiny."],
      zombie: ["Action / Survival", "Fight to survive the invasion!", "Explore devastated cities, gather resources and face zombie hordes in high-risk missions. Team up with friends to build defenses, rescue survivors and uncover the outbreak's mystery."],
      fortnite: ["Battle Royale / Building", "Fight for victory in a colorful, ever-changing world.", "Fortnite is free to play, with optional paid content such as the Battle Pass, skins and starter packs. This pack includes V-Bucks, an exclusive skin and accessories."],
      cod: ["FPS / Action", "Dive into the heart of modern military action.", "Play as elite soldiers in intense missions around the world. This installment offers a cinematic campaign, refined gameplay, next-generation graphics and competitive multiplayer."],
      pubg: ["Battle Royale / Shooter", "Be the last one standing on the ultimate battlefield.", "Parachute onto a remote island, find weapons and face up to 99 other players. PUBG delivers strategic, high-intensity survival with regular updates and new maps."],
      gta5: ["Action / Adventure", "Freedom, chaos and adventures in Los Santos.", "Explore Los Santos through the stories of three protagonists in a tale of crime, betrayal and freedom. Take on missions, heists and multiplayer modes in GTA Online."],
      fifa24: ["Sports / Football", "Experience next-generation football.", "Enjoy a realistic football experience with improved visuals and ball physics. Build your dream team in Ultimate Team or play an immersive player or manager career."],
      forza: ["Racing / Simulation", "Experience the ultimate race across Mexico.", "Explore Mexico's vibrant roads in a beautiful open world. Customize cars, take part in spectacular races and discover a huge range of events."],
      course: ["Futuristic racing", "Speed, drifting and adrenaline!", "Race anti-gravity vehicles on suspended tracks across neon megacities. Master boosts, dodge hazards and beat rivals in thrilling tournaments."],
      elden: ["Action RPG / Dark Fantasy", "Become the Elden Lord in a forgotten world.", "Explore a vast dark-fantasy world, discover mysterious kingdoms and face formidable foes in a challenging adventure where every discovery matters."],
      rdr2: ["Action / Adventure / Western", "A wild epic in the heart of the American West.", "Travel through a vast open world, follow an outlaw's story and discover spectacular landscapes in a richly detailed Western adventure."],
      cyberpunk: ["RPG / Science Fiction", "Welcome to Night City, the city of the future.", "Play as V in a futuristic metropolis where technology, personal choices and dangerous ambitions shape your story."],
      horror: ["Survival Horror", "Survive a night you will never forget.", "Explore a sinister mansion, solve puzzles and fight to survive in an atmosphere of constant horror and tension."]
    },
    ar: {
      hogwarts: ["أدوار / مغامرات", "تبدأ مغامرتك السحرية في هوغوورتس.", "ادخل عالماً سحرياً مفتوحاً مستوحى من عالم هاري بوتر. كن طالباً في هوغوورتس في القرن التاسع عشر، وتعلم التعويذات وحضّر الجرعات واكتشف أماكن غامضة لتصنع مصيرك."],
      zombie: ["أكشن / بقاء", "قاتل للنجاة من الغزو!", "استكشف المدن المدمرة واجمع الموارد وواجه جحافل الزومبي في مهام خطرة. تعاون مع أصدقائك لبناء الدفاعات وإنقاذ الناجين وكشف سر الوباء."],
      fortnite: ["باتل رويال / بناء", "قاتل لتحقيق النصر في عالم ملون ومتجدد.", "Fortnite لعبة مجانية مع محتوى اختياري مدفوع مثل بطاقة المعركة والأزياء وحزم البداية. تتضمن هذه الحزمة عملات V-Bucks وزياً حصرياً وإضافات."],
      cod: ["تصويب / أكشن", "انغمس في قلب العمليات العسكرية الحديثة.", "العب بشخصية جنود نخبة في مهام مكثفة حول العالم. تقدم هذه النسخة حملة سينمائية وأسلوب لعب مطوراً ورسومات حديثة وطوراً تنافسياً."],
      pubg: ["باتل رويال / تصويب", "كن آخر الناجين في ساحة المعركة.", "اهبط بالمظلة على جزيرة نائية واعثر على الأسلحة وواجه ما يصل إلى 99 لاعباً. تقدم PUBG تجربة بقاء استراتيجية ومكثفة مع تحديثات وخرائط جديدة."],
      gta5: ["أكشن / مغامرات", "حرية وفوضى ومغامرات في لوس سانتوس.", "استكشف لوس سانتوس عبر قصص ثلاثة أبطال في مغامرة عن الجريمة والخيانة والحرية. انطلق في المهام وعمليات السطو وأطوار اللعب الجماعي في GTA Online."],
      fifa24: ["رياضة / كرة القدم", "عِش تجربة كرة قدم من الجيل الجديد.", "استمتع بتجربة كرة قدم واقعية برسومات محسنة وفيزياء كرة متطورة. أنشئ فريق أحلامك في Ultimate Team أو خض مسيرة لاعب أو مدرب."],
      forza: ["سباقات / محاكاة", "عِش تجربة السباق المطلقة في المكسيك.", "استكشف طرق المكسيك المتنوعة في عالم مفتوح جميل. خصص سياراتك وشارك في سباقات مذهلة واكتشف الكثير من الفعاليات."],
      course: ["سباقات مستقبلية", "سرعة وانجراف وإثارة!", "قد مركبات مضادة للجاذبية على مسارات معلقة وسط مدن نيون. أتقن التسارع وتفادَ العقبات وتغلب على منافسيك في بطولات مشوقة."],
      elden: ["أدوار وأكشن / فانتازيا مظلمة", "أصبح سيد إلدن في عالم منسي.", "استكشف عالماً واسعاً من الفانتازيا المظلمة واكتشف ممالك غامضة وواجه خصوماً أقوياء في مغامرة صعبة لكل اكتشاف فيها قيمة."],
      rdr2: ["أكشن / مغامرات / الغرب الأمريكي", "ملحمة برية في قلب الغرب الأمريكي.", "اجتز عالماً مفتوحاً شاسعاً وتابع حكاية خارج عن القانون واكتشف مناظر خلابة في مغامرة غنية بالتفاصيل."],
      cyberpunk: ["أدوار / خيال علمي", "مرحباً بك في نايت سيتي، مدينة المستقبل.", "العب بشخصية V في مدينة مستقبلية ضخمة حيث تشكل التكنولوجيا والاختيارات والطموحات الخطرة أحداث قصتك."],
      horror: ["رعب وبقاء", "نجُ من ليلة لن تنساها أبداً.", "استكشف قصراً مخيفاً وحل الألغاز وحاول البقاء في أجواء من الرعب والتوتر المستمر."]
    }
  };
  const gameModes = {
    en: {
      hogwarts: "Single player", zombie: "Single player & online co-op", fortnite: "Online multiplayer",
      cod: "Single-player campaign & online multiplayer", pubg: "Online multiplayer",
      gta5: "Single player & online multiplayer (GTA Online)", fifa24: "Single player, local & online multiplayer",
      forza: "Single player & online multiplayer", course: "Single player & online multiplayer",
      elden: "Single player & online co-op", rdr2: "Single player & Red Dead Online",
      cyberpunk: "Single player", horror: "Single player"
    },
    ar: {
      hogwarts: "لاعب واحد", zombie: "لاعب واحد وتعاون عبر الإنترنت", fortnite: "لعب جماعي عبر الإنترنت",
      cod: "حملة فردية ولعب جماعي عبر الإنترنت", pubg: "لعب جماعي عبر الإنترنت",
      gta5: "لاعب واحد ولعب جماعي عبر الإنترنت (GTA Online)", fifa24: "لاعب واحد ولعب جماعي محلي وعبر الإنترنت",
      forza: "لاعب واحد ولعب جماعي عبر الإنترنت", course: "لاعب واحد ولعب جماعي عبر الإنترنت",
      elden: "لاعب واحد وتعاون عبر الإنترنت", rdr2: "لاعب واحد وRed Dead Online",
      cyberpunk: "لاعب واحد", horror: "لاعب واحد"
    }
  };
  function localizeGames(games) {
    const copy = gameCopy[language];
    if (!copy) return;
    games.forEach(game => {
      const localized = copy[game.id];
      if (localized) [game.genre, game.tagline, game.desc] = localized;
      if (gameModes[language][game.id]) game.mode = gameModes[language][game.id];
    });
  }
  if (pageTitles[language] && document.body) {
    const page = document.body.dataset.page;
    document.title = pageTitles[language][page] || document.title;
    const description = document.querySelector('meta[name="description"]');
    if (description && pageDescriptions[language][page]) description.content = pageDescriptions[language][page];
  }

  function translateValue(value) {
    const translated = (dictionaries[language] && dictionaries[language][value]) || value;
    if (translated !== value || language === "fr") return translated;
    const action = value.match(/^(Voir|Visuel de|Ajouter) (.+?)( aux favoris| au panier)?$/);
    if (!action) return value;
    const title = action[2], suffix = action[3] || "";
    if (language === "en") {
      if (action[1] === "Voir") return `View ${title}`;
      if (action[1] === "Visuel de") return `Artwork for ${title}`;
      return `Add ${title} ${suffix === " aux favoris" ? "to favourites" : "to cart"}`;
    }
    if (action[1] === "Voir") return `عرض ${title}`;
    if (action[1] === "Visuel de") return `صورة ${title}`;
    return `أضف ${title} ${suffix === " aux favoris" ? "إلى المفضلة" : "إلى السلة"}`;
  }
  function apply(root) {
    if (!root || language === "fr") return;
    if (root.nodeType === Node.TEXT_NODE) {
      const current = root.nodeValue.trim();
      const translated = translateValue(current);
      if (current !== translated) root.nodeValue = root.nodeValue.replace(current, translated);
      return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim()) continue;
      const translated = translateValue(node.nodeValue.trim());
      if (translated !== node.nodeValue.trim()) {
        const leading = node.nodeValue.match(/^\s*/)[0];
        const trailing = node.nodeValue.match(/\s*$/)[0];
        node.nodeValue = leading + translated + trailing;
      }
    }
    if (root.nodeType === Node.ELEMENT_NODE || root === document) {
      const elements = root === document ? document.querySelectorAll("*") : [root, ...root.querySelectorAll("*")];
      elements.forEach(el => ["aria-label", "placeholder", "title", "alt"].forEach(name => {
        if (el.hasAttribute(name)) el.setAttribute(name, translateValue(el.getAttribute(name)));
      }));
    }
  }
  if (language !== "fr" && document.body) {
    new MutationObserver(records => records.forEach(record => {
      if (record.type === "characterData") apply(record.target.parentElement);
      record.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) apply(node);
      });
    })).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function setLanguage(next) {
    if (!["fr", "en", "ar"].includes(next)) return;
    try { localStorage.setItem("zj-language", next); } catch {}
    location.reload();
  }
  const lang = language === "ar" ? "ar" : language;
  document.documentElement.lang = lang;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  window.ZJLocale = { get language() { return language; }, apply, setLanguage, translateValue, localizeGames };
})();
