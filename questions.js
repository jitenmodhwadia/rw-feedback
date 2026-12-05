/* Richwealth Client Feedback — all question content (EN / GU / HI).
   Edit wording here only; index.html renders it.
   Types: single, multi, scale (1-5 words), nps (0-10), text, textarea, matrix, select.
   showIf: {q:'id', in:[values]} shows a question only for those earlier answers. */

const O = (v, en, gu, hi) => ({ v, en, gu, hi });

const SCALE5 = [
  O(1, 'Poor', 'ખરાબ', 'खराब'),
  O(2, 'Average', 'સામાન્ય', 'सामान्य'),
  O(3, 'Good', 'સારું', 'अच्छा'),
  O(4, 'Very good', 'ખૂબ સારું', 'बहुत अच्छा'),
  O(5, 'Excellent', 'ઉત્તમ', 'उत्कृष्ट'),
];

const YES_SOMETIMES_NO = [
  O('yes', 'Yes, regularly', 'હા, નિયમિત', 'हाँ, नियमित रूप से'),
  O('sometimes', 'Sometimes', 'ક્યારેક', 'कभी-कभी'),
  O('no', 'No', 'ના', 'नहीं'),
];

const RM_LIST = [
  O('divyesh', 'Divyesh Keshariya', 'દિવ્યેશ કેશરિયા', 'दिव्येश केशरिया'),
  O('yogesh', 'Yogesh Bhadra', 'યોગેશ ભાદ્રા', 'योगेश भाद्रा'),
  O('shreyans', 'Shreyans Bavishi', 'શ્રેયાંસ બાવીશી', 'श्रेयांस बावीशी'),
  O('drashti_p', 'Drashti Patel', 'દ્રષ્ટિ પટેલ', 'दृष्टि पटेल'),
  O('ashvin', 'Ashvin Zala', 'અશ્વિન ઝાલા', 'अश्विन झाला'),
  O('miten', 'Miten Lodhiya', 'મિતેન લોઢિયા', 'मितेन लोढिया'),
  O('shivani', 'Shivani Thakkar', 'શિવાની ઠક્કર', 'शिवानी ठक्कर'),
  O('suhani', 'Suhani Solanki', 'સુહાની સોલંકી', 'सुहानी सोलंकी'),
  O('keval', 'Keval Dhakan', 'કેવલ ધકાણ', 'केवल धकाण'),
  O('nayab', 'Nayab Jivani', 'નાયાબ જીવાણી', 'नायाब जीवाणी'),
  O('sunita', 'Sunita Momin', 'સુનિતા મોમિન', 'सुनीता मोमिन'),
  O('drashti_l', 'Drashti Lodhari', 'દ્રષ્ટિ લોઢારી', 'दृष्टि लोढारी'),
  O('founders', 'I deal directly with the founders', 'હું સીધો સ્થાપકો સાથે વાત કરું છું', 'मैं सीधे संस्थापकों से बात करता/करती हूँ'),
  O('dont_know', 'I don\'t know who my RM is', 'મારા RM કોણ છે તે ખબર નથી', 'मुझे नहीं पता मेरे RM कौन हैं'),
  O('other', 'Someone else', 'બીજું કોઈ', 'कोई और'),
];

const SECTIONS = [
  /* ---------------------------------------------------------------- 1 */
  {
    id: 'you',
    title: { en: 'About you', gu: 'તમારા વિશે', hi: 'आपके बारे में' },
    intro: {
      en: 'Only the founders\' office reads this form. Your RM does not see your answers.',
      gu: 'આ ફોર્મ ફક્ત સ્થાપકોની ઑફિસ વાંચે છે. તમારા RM તમારા જવાબો જોઈ શકતા નથી.',
      hi: 'यह फ़ॉर्म केवल संस्थापकों का कार्यालय पढ़ता है। आपके RM आपके जवाब नहीं देख सकते।',
    },
    qs: [
      { id: 'name', type: 'text', autocomplete: 'name',
        q: { en: 'Your name', gu: 'તમારું નામ', hi: 'आपका नाम' },
        hint: { en: 'Optional. Leave blank if you prefer not to say.', gu: 'મરજિયાત. ન લખવું હોય તો ખાલી રાખો.', hi: 'वैकल्पिक। न लिखना चाहें तो खाली छोड़ें।' } },
      { id: 'mobile', type: 'text', inputmode: 'tel', autocomplete: 'tel', pattern: '[0-9 +]{10,15}',
        q: { en: 'Mobile number', gu: 'મોબાઇલ નંબર', hi: 'मोबाइल नंबर' },
        hint: { en: 'Optional. Lets the founders\' office call you back about your feedback.', gu: 'મરજિયાત. તમારા પ્રતિભાવ અંગે સ્થાપકોની ઑફિસ તમને ફોન કરી શકે.', hi: 'वैकल्पिक। आपकी राय पर संस्थापकों का कार्यालय आपको वापस कॉल कर सके।' } },
      { id: 'city', type: 'text', autocomplete: 'address-level2',
        q: { en: 'Your city', gu: 'તમારું શહેર', hi: 'आपका शहर' } },
      { id: 'since', type: 'single', req: true,
        q: { en: 'Since when have you been with Richwealth?', gu: 'તમે Richwealth સાથે ક્યારથી જોડાયેલા છો?', hi: 'आप Richwealth के साथ कब से जुड़े हैं?' },
        opts: [
          O('lt1', 'Less than 1 year', '1 વર્ષથી ઓછું', '1 साल से कम'),
          O('1_3', '1 to 3 years', '1 થી 3 વર્ષ', '1 से 3 साल'),
          O('3_5', '3 to 5 years', '3 થી 5 વર્ષ', '3 से 5 साल'),
          O('5_10', '5 to 10 years', '5 થી 10 વર્ષ', '5 से 10 साल'),
          O('10p', 'More than 10 years', '10 વર્ષથી વધુ', '10 साल से ज़्यादा'),
        ] },
      { id: 'family', type: 'single',
        q: { en: 'Have other family members also invested with us?', gu: 'શું તમારા પરિવારના બીજા સભ્યોએ પણ અમારી સાથે રોકાણ કર્યું છે?', hi: 'क्या आपके परिवार के दूसरे सदस्यों ने भी हमारे साथ निवेश किया है?' },
        opts: [
          O('only_me', 'No, only me', 'ના, ફક્ત હું', 'नहीं, केवल मैं'),
          O('1_2', 'Yes, 1 or 2 members', 'હા, 1 કે 2 સભ્યો', 'हाँ, 1 या 2 सदस्य'),
          O('3p', 'Yes, 3 or more members', 'હા, 3 કે વધુ સભ્યો', 'हाँ, 3 या ज़्यादा सदस्य'),
        ] },
      { id: 'how_joined', type: 'single',
        q: { en: 'How did you first come to Richwealth?', gu: 'તમે પહેલી વાર Richwealth સુધી કેવી રીતે પહોંચ્યા?', hi: 'आप पहली बार Richwealth तक कैसे पहुँचे?' },
        opts: [
          O('friend', 'A friend or relative told me', 'મિત્ર કે સગાએ કહ્યું', 'किसी दोस्त या रिश्तेदार ने बताया'),
          O('rm', 'A Richwealth RM met me', 'Richwealth ના RM મને મળ્યા', 'Richwealth के RM मुझसे मिले'),
          O('seminar', 'Seminar or live session', 'સેમિનાર કે લાઇવ સેશન', 'सेमिनार या लाइव सेशन'),
          O('social', 'Social media or YouTube', 'સોશિયલ મીડિયા કે YouTube', 'सोशल मीडिया या YouTube'),
          O('founders', 'I know the founders personally', 'હું સ્થાપકોને અંગત રીતે ઓળખું છું', 'मैं संस्थापकों को व्यक्तिगत रूप से जानता/जानती हूँ'),
        ] },
    ],
  },

  /* ---------------------------------------------------------------- 2 */
  {
    id: 'rm',
    title: { en: 'Your relationship manager', gu: 'તમારા રિલેશનશિપ મેનેજર (RM)', hi: 'आपके रिलेशनशिप मैनेजर (RM)' },
    intro: {
      en: 'Your RM is the person who should look after you: calls, updates, help with payouts and new plans. Please be honest. It helps us look after you better.',
      gu: 'RM એ વ્યક્તિ છે જેમણે તમારી સંભાળ રાખવાની છે: ફોન, માહિતી, પેઆઉટ અને નવા પ્લાનમાં મદદ. કૃપા કરી સાચું કહો. તેનાથી અમે તમારી વધુ સારી સંભાળ રાખી શકીશું.',
      hi: 'RM वह व्यक्ति हैं जिन्हें आपका ध्यान रखना है: कॉल, जानकारी, पेआउट और नए प्लान में मदद। कृपया सच बताइए। इससे हम आपका और अच्छा ध्यान रख पाएँगे।',
    },
    qs: [
      { id: 'rm_name', type: 'select', req: true,
        q: { en: 'Who is your RM at Richwealth?', gu: 'Richwealth માં તમારા RM કોણ છે?', hi: 'Richwealth में आपके RM कौन हैं?' },
        opts: RM_LIST },
      { id: 'rm_other', type: 'text', showIf: { q: 'rm_name', in: ['other'] },
        q: { en: 'Please write your RM\'s name', gu: 'કૃપા કરી તમારા RM નું નામ લખો', hi: 'कृपया अपने RM का नाम लिखें' } },
      { id: 'rm_freq', type: 'single', req: true,
        q: { en: 'How often does your RM contact you?', gu: 'તમારા RM તમારો કેટલી વાર સંપર્ક કરે છે?', hi: 'आपके RM आपसे कितनी बार संपर्क करते हैं?' },
        opts: [
          O('weekly', 'Every week', 'દર અઠવાડિયે', 'हर हफ़्ते'),
          O('monthly', 'About once a month', 'લગભગ મહિનામાં એક વાર', 'लगभग महीने में एक बार'),
          O('few_months', 'Once in a few months', 'થોડા મહિનામાં એક વાર', 'कुछ महीनों में एक बार'),
          O('only_when_i_call', 'Only when I call them', 'ફક્ત હું ફોન કરું ત્યારે', 'केवल जब मैं कॉल करूँ'),
          O('never', 'Never', 'ક્યારેય નહીં', 'कभी नहीं'),
        ] },
      { id: 'rm_last', type: 'single', req: true,
        q: { en: 'When did your RM last call or meet you on their own?', gu: 'તમારા RM એ પોતાની રીતે છેલ્લે ક્યારે ફોન કર્યો કે મળ્યા?', hi: 'आपके RM ने खुद से आख़िरी बार कब कॉल किया या मिले?' },
        opts: [
          O('week', 'In the last 7 days', 'છેલ્લા 7 દિવસમાં', 'पिछले 7 दिनों में'),
          O('month', 'In the last month', 'છેલ્લા મહિનામાં', 'पिछले महीने में'),
          O('3m', '1 to 3 months ago', '1 થી 3 મહિના પહેલાં', '1 से 3 महीने पहले'),
          O('6m', 'More than 3 months ago', '3 મહિનાથી વધુ પહેલાં', '3 महीने से ज़्यादा पहले'),
          O('never', 'They have never called on their own', 'પોતાની રીતે ક્યારેય ફોન નથી કર્યો', 'खुद से कभी कॉल नहीं किया'),
          O('dont_remember', 'I don\'t remember', 'યાદ નથી', 'याद नहीं'),
        ] },
      { id: 'who_initiates', type: 'single', req: true,
        q: { en: 'Who usually starts the conversation?', gu: 'સામાન્ય રીતે વાત કોણ શરૂ કરે છે?', hi: 'आम तौर पर बात कौन शुरू करता है?' },
        opts: [
          O('rm', 'My RM, mostly', 'મોટે ભાગે મારા RM', 'ज़्यादातर मेरे RM'),
          O('both', 'Both of us equally', 'બંને સરખા', 'दोनों बराबर'),
          O('me', 'Me, mostly', 'મોટે ભાગે હું', 'ज़्यादातर मैं'),
          O('only_me', 'Only me. I do everything myself.', 'ફક્ત હું. બધું હું જાતે કરું છું.', 'केवल मैं। सब कुछ मैं खुद करता/करती हूँ।'),
        ] },
      { id: 'rm_reach', type: 'single',
        q: { en: 'When you call your RM, do they pick up or call back?', gu: 'તમે RM ને ફોન કરો ત્યારે શું તે ઉપાડે છે કે પાછો ફોન કરે છે?', hi: 'जब आप RM को कॉल करते हैं, क्या वे उठाते हैं या वापस कॉल करते हैं?' },
        opts: [
          O('always', 'Always, the same day', 'હંમેશા, એ જ દિવસે', 'हमेशा, उसी दिन'),
          O('mostly', 'Mostly, within 1 or 2 days', 'મોટે ભાગે, 1-2 દિવસમાં', 'ज़्यादातर, 1-2 दिन में'),
          O('rarely', 'Rarely. I have to keep trying.', 'ભાગ્યે જ. વારંવાર પ્રયત્ન કરવો પડે.', 'कभी-कभार। बार-बार कोशिश करनी पड़ती है।'),
          O('no', 'No, they do not respond', 'ના, જવાબ નથી આપતા', 'नहीं, जवाब नहीं देते'),
        ] },
      { id: 'rm_polite', type: 'scale', req: true,
        q: { en: 'How polite and respectful is your RM?', gu: 'તમારા RM કેટલા વિનમ્ર અને આદરપૂર્ણ છે?', hi: 'आपके RM कितने विनम्र और सम्मानजनक हैं?' }, opts: SCALE5 },
      { id: 'rm_knowledge', type: 'scale', req: true,
        q: { en: 'How well does your RM explain plans and answer your questions?', gu: 'તમારા RM પ્લાન કેટલી સારી રીતે સમજાવે છે અને પ્રશ્નોના જવાબ આપે છે?', hi: 'आपके RM प्लान कितनी अच्छी तरह समझाते हैं और सवालों के जवाब देते हैं?' }, opts: SCALE5 },
      { id: 'rm_promise', type: 'scale', req: true,
        q: { en: 'Does your RM do what they promise, on time?', gu: 'શું તમારા RM આપેલું વચન સમયસર પૂરું કરે છે?', hi: 'क्या आपके RM अपना वादा समय पर पूरा करते हैं?' }, opts: SCALE5 },
      { id: 'rm_updates', type: 'single',
        q: { en: 'Does your RM tell you about new plans, events and company news?', gu: 'શું તમારા RM તમને નવા પ્લાન, કાર્યક્રમો અને કંપનીના સમાચાર જણાવે છે?', hi: 'क्या आपके RM आपको नए प्लान, कार्यक्रम और कंपनी की ख़बरें बताते हैं?' },
        opts: YES_SOMETIMES_NO },
      { id: 'rm_wishes', type: 'single',
        q: { en: 'Do you get birthday and festival wishes from Richwealth?', gu: 'શું તમને Richwealth તરફથી જન્મદિવસ અને તહેવારની શુભેચ્છા મળે છે?', hi: 'क्या आपको Richwealth से जन्मदिन और त्योहार की शुभकामनाएँ मिलती हैं?' },
        opts: YES_SOMETIMES_NO },
      { id: 'rm_gift', type: 'single',
        q: { en: 'Did you receive the Richwealth festival gift this year?', gu: 'શું તમને આ વર્ષે Richwealth ની તહેવારની ભેટ મળી?', hi: 'क्या आपको इस साल Richwealth का त्योहार उपहार मिला?' },
        opts: [
          O('yes_rm', 'Yes, my RM brought it personally', 'હા, RM જાતે આપવા આવ્યા', 'हाँ, RM खुद देने आए'),
          O('yes_other', 'Yes, by courier or from the office', 'હા, કુરિયરથી કે ઑફિસથી', 'हाँ, कूरियर से या ऑफ़िस से'),
          O('no', 'No, I did not receive it', 'ના, મને નથી મળી', 'नहीं, मुझे नहीं मिला'),
          O('not_sure', 'Not sure', 'ખાતરી નથી', 'पक्का नहीं पता'),
        ] },
      { id: 'rm_change', type: 'single',
        q: { en: 'Would you like to keep your current RM?', gu: 'શું તમે તમારા હાલના RM ચાલુ રાખવા માંગો છો?', hi: 'क्या आप अपने मौजूदा RM ही रखना चाहते हैं?' },
        opts: [
          O('keep', 'Yes, I am happy with my RM', 'હા, હું મારા RM થી ખુશ છું', 'हाँ, मैं अपने RM से खुश हूँ'),
          O('improve', 'Yes, but they should contact me more', 'હા, પણ તેમણે વધુ સંપર્ક કરવો જોઈએ', 'हाँ, लेकिन उन्हें ज़्यादा संपर्क करना चाहिए'),
          O('change', 'I would like a different RM', 'મને બીજા RM જોઈએ છે', 'मुझे दूसरे RM चाहिए'),
        ] },
    ],
  },

  /* ---------------------------------------------------------------- 3 */
  {
    id: 'referral',
    title: { en: 'Friends you introduced', gu: 'તમે જોડેલા મિત્રો', hi: 'आपके द्वारा जोड़े गए मित्र' },
    intro: {
      en: 'Many of our new investors come because you trusted us enough to tell a friend. We want to know how we looked after them.',
      gu: 'અમારા ઘણા નવા રોકાણકારો એટલા માટે આવે છે કે તમે અમારા પર ભરોસો રાખી મિત્રને કહ્યું. અમે તેમની કેવી સંભાળ રાખી તે જાણવું છે.',
      hi: 'हमारे कई नए निवेशक इसलिए आते हैं क्योंकि आपने हम पर भरोसा करके किसी दोस्त को बताया। हम जानना चाहते हैं कि हमने उनका कैसा ध्यान रखा।',
    },
    qs: [
      { id: 'ref_count', type: 'single', req: true,
        q: { en: 'In the last 12 months, how many people have you told about Richwealth?', gu: 'છેલ્લા 12 મહિનામાં તમે કેટલા લોકોને Richwealth વિશે કહ્યું છે?', hi: 'पिछले 12 महीनों में आपने कितने लोगों को Richwealth के बारे में बताया है?' },
        opts: [
          O('0', 'None yet', 'હજી કોઈને નહીં', 'अभी तक किसी को नहीं'),
          O('1', '1 person', '1 વ્યક્તિ', '1 व्यक्ति'),
          O('2_3', '2 or 3 people', '2 કે 3 લોકો', '2 या 3 लोग'),
          O('4p', '4 or more people', '4 કે વધુ લોકો', '4 या ज़्यादा लोग'),
        ] },
      { id: 'ref_told', type: 'multi', showIf: { q: 'ref_count', in: ['1', '2_3', '4p'] },
        q: { en: 'Whom did you pass their details to?', gu: 'તમે તેમની વિગત કોને આપી?', hi: 'आपने उनकी जानकारी किसे दी?' },
        hint: { en: 'Tick all that apply.', gu: 'લાગુ પડે તે બધા પર ટિક કરો.', hi: 'जो लागू हों, सब पर टिक करें।' },
        opts: [
          O('my_rm', 'My RM', 'મારા RM ને', 'मेरे RM को'),
          O('office', 'The Richwealth office', 'Richwealth ઑફિસને', 'Richwealth ऑफ़िस को'),
          O('founders', 'The founders directly', 'સીધા સ્થાપકોને', 'सीधे संस्थापकों को'),
          O('friend_self', 'My friend contacted Richwealth himself', 'મારા મિત્રએ જાતે સંપર્ક કર્યો', 'मेरे दोस्त ने खुद संपर्क किया'),
        ] },
      { id: 'ref_followup', type: 'single', showIf: { q: 'ref_count', in: ['1', '2_3', '4p'] }, req: true,
        q: { en: 'After you passed on the details, how quickly did Richwealth contact your friend?', gu: 'તમે વિગત આપ્યા પછી Richwealth એ તમારા મિત્રનો કેટલી ઝડપથી સંપર્ક કર્યો?', hi: 'आपके जानकारी देने के बाद Richwealth ने आपके दोस्त से कितनी जल्दी संपर्क किया?' },
        opts: [
          O('same_day', 'The same day', 'એ જ દિવસે', 'उसी दिन'),
          O('2_3d', 'Within 2 or 3 days', '2 કે 3 દિવસમાં', '2 या 3 दिन में'),
          O('week', 'Within a week', 'એક અઠવાડિયામાં', 'एक हफ़्ते में'),
          O('late', 'Late. I had to remind them.', 'મોડું. મારે યાદ કરાવવું પડ્યું.', 'देर से। मुझे याद दिलाना पड़ा।'),
          O('never', 'Nobody contacted my friend', 'મારા મિત્રનો કોઈએ સંપર્ક ન કર્યો', 'किसी ने मेरे दोस्त से संपर्क नहीं किया'),
          O('dont_know', 'I don\'t know', 'ખબર નથી', 'पता नहीं'),
        ] },
      { id: 'ref_result', type: 'single', showIf: { q: 'ref_count', in: ['1', '2_3', '4p'] },
        q: { en: 'Did your friend invest?', gu: 'શું તમારા મિત્રએ રોકાણ કર્યું?', hi: 'क्या आपके दोस्त ने निवेश किया?' },
        opts: [
          O('yes', 'Yes', 'હા', 'हाँ'),
          O('in_process', 'They are still deciding', 'હજી વિચારે છે', 'अभी सोच रहे हैं'),
          O('no', 'No', 'ના', 'नहीं'),
          O('dont_know', 'I don\'t know', 'ખબર નથી', 'पता नहीं'),
        ] },
      { id: 'ref_why_not', type: 'multi', showIf: { q: 'ref_result', in: ['no', 'in_process'] },
        q: { en: 'What held them back?', gu: 'તેમને શું રોક્યું?', hi: 'उन्हें किस बात ने रोका?' },
        opts: [
          O('no_followup', 'Nobody followed up properly', 'કોઈએ યોગ્ય ફોલો-અપ ન કર્યું', 'किसी ने ठीक से फ़ॉलो-अप नहीं किया'),
          O('more_info', 'They needed clearer information', 'તેમને વધુ સ્પષ્ટ માહિતી જોઈતી હતી', 'उन्हें और साफ़ जानकारी चाहिए थी'),
          O('meet', 'They wanted to meet someone in person', 'તેઓ કોઈને રૂબરૂ મળવા માંગતા હતા', 'वे किसी से आमने-सामने मिलना चाहते थे'),
          O('not_ready', 'They were not ready with money yet', 'હજી પૈસા તૈયાર ન હતા', 'अभी पैसे तैयार नहीं थे'),
          O('trust', 'They needed more trust in a new company', 'નવી કંપની પર વધુ ભરોસો જોઈતો હતો', 'नई कंपनी पर और भरोसा चाहिए था'),
          O('family', 'Their family had to agree first', 'પહેલાં પરિવારની સંમતિ જોઈતી હતી', 'पहले परिवार की सहमति चाहिए थी'),
        ] },
      { id: 'ref_more', type: 'single', req: true,
        q: { en: 'If we look after your friends well, would you introduce more people?', gu: 'જો અમે તમારા મિત્રોની સારી સંભાળ રાખીએ, તો શું તમે વધુ લોકોને જોડશો?', hi: 'अगर हम आपके दोस्तों का अच्छा ध्यान रखें, तो क्या आप और लोगों को जोड़ेंगे?' },
        opts: [
          O('yes', 'Yes, certainly', 'હા, ચોક્કસ', 'हाँ, ज़रूर'),
          O('maybe', 'Maybe', 'કદાચ', 'शायद'),
          O('no', 'No', 'ના', 'नहीं'),
        ] },
      { id: 'ref_have_now', type: 'single',
        q: { en: 'Do you know someone right now who may want to invest?', gu: 'શું તમે અત્યારે કોઈને ઓળખો છો જે રોકાણ કરવા માંગે છે?', hi: 'क्या आप अभी किसी को जानते हैं जो निवेश करना चाहते हैं?' },
        hint: { en: 'If yes, the founders\' office will call you first. We never call your friend without asking you.', gu: 'જો હા, તો સ્થાપકોની ઑફિસ પહેલાં તમને ફોન કરશે. તમને પૂછ્યા વગર અમે તમારા મિત્રને ક્યારેય ફોન નહીં કરીએ.', hi: 'अगर हाँ, तो संस्थापकों का कार्यालय पहले आपको कॉल करेगा। आपसे पूछे बिना हम आपके दोस्त को कभी कॉल नहीं करेंगे।' },
        opts: [
          O('yes', 'Yes, please call me', 'હા, મને ફોન કરો', 'हाँ, मुझे कॉल करें'),
          O('later', 'Maybe later', 'કદાચ પછી', 'शायद बाद में'),
          O('no', 'Not right now', 'અત્યારે નહીં', 'अभी नहीं'),
        ] },
    ],
  },

  /* ---------------------------------------------------------------- 4 */
  {
    id: 'plans',
    title: { en: 'What you know about Richwealth', gu: 'Richwealth વિશે તમે શું જાણો છો', hi: 'Richwealth के बारे में आप क्या जानते हैं' },
    intro: {
      en: 'There are no wrong answers. This tells us what we have not explained well enough.',
      gu: 'કોઈ જવાબ ખોટો નથી. તેનાથી અમને ખબર પડશે કે અમે શું સારી રીતે નથી સમજાવ્યું.',
      hi: 'कोई जवाब ग़लत नहीं है। इससे हमें पता चलेगा कि हमने क्या ठीक से नहीं समझाया।',
    },
    qs: [
      { id: 'know_plans', type: 'matrix', req: true,
        q: { en: 'How well do you know each of these?', gu: 'આમાંથી દરેક વિશે તમે કેટલું જાણો છો?', hi: 'इनमें से हर एक के बारे में आप कितना जानते हैं?' },
        cols: [
          O('well', 'I know it well', 'સારી રીતે જાણું છું', 'अच्छी तरह जानता/जानती हूँ'),
          O('heard', 'I have heard of it', 'સાંભળ્યું છે', 'सुना है'),
          O('never', 'Never heard of it', 'ક્યારેય સાંભળ્યું નથી', 'कभी नहीं सुना'),
        ],
        rows: [
          O('monthly', 'Monthly payout plans', 'માસિક પેઆઉટ પ્લાન', 'मासिक पेआउट प्लान'),
          O('lumpsum', 'Lump sum and yearly plans', 'લમ્પસમ અને વાર્ષિક પ્લાન', 'लम्पसम और वार्षिक प्लान'),
          O('prive', 'Privé Benefit membership', 'Privé બેનિફિટ મેમ્બરશિપ', 'Privé बेनिफ़िट मेंबरशिप'),
          O('prive_plus', 'Privé Plus', 'Privé પ્લસ', 'Privé प्लस'),
          O('aca', 'ACA (Richwealth Regional Partner)', 'ACA (Richwealth રિજનલ પાર્ટનર)', 'ACA (Richwealth रीजनल पार्टनर)'),
          O('property1', 'Property plan: 1% a month, backed by a property guarantee', 'પ્રોપર્ટી પ્લાન: મહિને 1%, પ્રોપર્ટીની ગેરંટી સાથે', 'प्रॉपर्टी प्लान: महीने का 1%, प्रॉपर्टी गारंटी के साथ'),
          O('vishram', 'Vishram Dwarka villa project', 'વિશ્રામ દ્વારકા વિલા પ્રોજેક્ટ', 'विश्राम द्वारका विला प्रोजेक्ट'),
          O('referral', 'Referral benefits', 'રેફરલ લાભ', 'रेफ़रल लाभ'),
        ] },
      { id: 'know_rules', type: 'matrix', req: true,
        q: { en: 'How clear are these rules to you?', gu: 'આ નિયમો તમને કેટલા સ્પષ્ટ છે?', hi: 'ये नियम आपको कितने साफ़ हैं?' },
        cols: [
          O('clear', 'Clear', 'સ્પષ્ટ', 'साफ़'),
          O('partly', 'Partly', 'થોડા', 'थोड़ा'),
          O('unclear', 'Not clear', 'સ્પષ્ટ નથી', 'साफ़ नहीं'),
        ],
        rows: [
          O('payout_date', 'Which date my payout comes', 'મારું પેઆઉટ કઈ તારીખે આવે છે', 'मेरा पेआउट किस तारीख़ को आता है'),
          O('tds', 'TDS deduction and TDS certificate', 'TDS કપાત અને TDS સર્ટિફિકેટ', 'TDS कटौती और TDS सर्टिफ़िकेट'),
          O('withdraw', 'How to take my money back, and the notice needed', 'મારા પૈસા પાછા કેવી રીતે લેવા, અને કેટલી નોટિસ જોઈએ', 'अपने पैसे वापस कैसे लें, और कितना नोटिस चाहिए'),
          O('nominee', 'Nominee and what happens to my investment for my family', 'નોમિની અને પરિવાર માટે મારા રોકાણનું શું થાય', 'नॉमिनी और परिवार के लिए मेरे निवेश का क्या होगा'),
          O('kyc', 'Why KYC is needed and how to update it', 'KYC શા માટે જરૂરી છે અને કેવી રીતે અપડેટ કરવું', 'KYC क्यों ज़रूरी है और कैसे अपडेट करें'),
          O('prive_rules', 'Privé membership rules', 'Privé મેમ્બરશિપના નિયમો', 'Privé मेंबरशिप के नियम'),
        ] },
      { id: 'want_details', type: 'multi',
        q: { en: 'Which of these would you like someone to explain to you?', gu: 'આમાંથી શેના વિશે તમને કોઈ સમજાવે તેવું ઇચ્છો છો?', hi: 'इनमें से किसके बारे में आप चाहेंगे कि कोई आपको समझाए?' },
        hint: { en: 'The founders\' office will arrange a call. Tick all that apply.', gu: 'સ્થાપકોની ઑફિસ ફોનની વ્યવસ્થા કરશે. લાગુ પડે તે બધા પર ટિક કરો.', hi: 'संस्थापकों का कार्यालय कॉल की व्यवस्था करेगा। जो लागू हों, सब पर टिक करें।' },
        opts: [
          O('prive', 'Privé Benefit', 'Privé બેનિફિટ', 'Privé बेनिफ़िट'),
          O('prive_plus', 'Privé Plus', 'Privé પ્લસ', 'Privé प्लस'),
          O('aca', 'ACA partnership', 'ACA પાર્ટનરશિપ', 'ACA पार्टनरशिप'),
          O('property1', '1% property plan', '1% પ્રોપર્ટી પ્લાન', '1% प्रॉपर्टी प्लान'),
          O('vishram', 'Vishram Dwarka', 'વિશ્રામ દ્વારકા', 'विश्राम द्वारका'),
          O('family_plan', 'A plan for my children or family', 'મારા બાળકો કે પરિવાર માટે પ્લાન', 'मेरे बच्चों या परिवार के लिए प्लान'),
          O('none', 'Nothing right now', 'અત્યારે કંઈ નહીં', 'अभी कुछ नहीं'),
        ] },
    ],
  },

  /* ---------------------------------------------------------------- 5 */
  {
    id: 'money',
    title: { en: 'Your money and your future', gu: 'તમારા પૈસા અને તમારું ભવિષ્ય', hi: 'आपका पैसा और आपका भविष्य' },
    intro: {
      en: 'We know many of you have trusted us with a big part of your life\'s savings. We work like your family\'s earning son, and we need to plan the way you plan.',
      gu: 'અમે જાણીએ છીએ કે તમારામાંથી ઘણાએ જીવનની બચતનો મોટો ભાગ અમને સોંપ્યો છે. અમે તમારા પરિવારના કમાતા દીકરાની જેમ કામ કરીએ છીએ, એટલે તમે જેમ વિચારો છો તેમ અમારે પણ આયોજન કરવું છે.',
      hi: 'हम जानते हैं कि आप में से कई लोगों ने जीवन भर की बचत का बड़ा हिस्सा हमें सौंपा है। हम आपके परिवार के कमाने वाले बेटे की तरह काम करते हैं, इसलिए जैसे आप सोचते हैं वैसे ही हमें भी योजना बनानी है।',
    },
    qs: [
      { id: 'savings_share', type: 'single', req: true,
        q: { en: 'Roughly what part of your total savings is with Richwealth?', gu: 'તમારી કુલ બચતનો આશરે કેટલો ભાગ Richwealth પાસે છે?', hi: 'आपकी कुल बचत का लगभग कितना हिस्सा Richwealth के पास है?' },
        opts: [
          O('lt25', 'Less than a quarter', 'ચોથા ભાગથી ઓછું', 'एक चौथाई से कम'),
          O('25_50', 'A quarter to half', 'ચોથા ભાગથી અડધું', 'एक चौथाई से आधा'),
          O('50_75', 'Half to three quarters', 'અડધાથી પોણું', 'आधे से तीन चौथाई'),
          O('gt75', 'Most of my savings', 'મારી મોટા ભાગની બચત', 'मेरी ज़्यादातर बचत'),
          O('prefer_not', 'I prefer not to say', 'કહેવા નથી માંગતો', 'बताना नहीं चाहता/चाहती'),
        ] },
      { id: 'payout_role', type: 'single', req: true,
        q: { en: 'What does your monthly payout mean for your home?', gu: 'તમારું માસિક પેઆઉટ તમારા ઘર માટે શું છે?', hi: 'आपका मासिक पेआउट आपके घर के लिए क्या मायने रखता है?' },
        opts: [
          O('main', 'It runs our household expenses', 'તેનાથી ઘરખર્ચ ચાલે છે', 'इससे घर का खर्च चलता है'),
          O('support', 'It supports our other income', 'બીજી આવકમાં મદદ કરે છે', 'दूसरी आमदनी में मदद करता है'),
          O('reinvest', 'I save or reinvest it', 'હું બચાવું છું કે ફરી રોકું છું', 'मैं बचाता हूँ या फिर से निवेश करता हूँ'),
          O('no_monthly', 'I don\'t take a monthly payout', 'હું માસિક પેઆઉટ નથી લેતો', 'मैं मासिक पेआउट नहीं लेता'),
        ] },
      { id: 'hold_years', type: 'single', req: true,
        q: { en: 'How long can you keep your money with us without needing it back?', gu: 'તમે પાછા માંગ્યા વગર તમારા પૈસા અમારી પાસે કેટલો સમય રાખી શકો?', hi: 'आप वापस माँगे बिना अपना पैसा हमारे पास कितने समय तक रख सकते हैं?' },
        opts: [
          O('lt1', 'Less than 1 year', '1 વર્ષથી ઓછું', '1 साल से कम'),
          O('1_3', '1 to 3 years', '1 થી 3 વર્ષ', '1 से 3 साल'),
          O('3_5', '3 to 5 years', '3 થી 5 વર્ષ', '3 से 5 साल'),
          O('5_10', '5 to 10 years', '5 થી 10 વર્ષ', '5 से 10 साल'),
          O('10p', 'More than 10 years', '10 વર્ષથી વધુ', '10 साल से ज़्यादा'),
        ] },
      { id: 'future_years', type: 'single', req: true,
        q: { en: 'How many years do you see yourself with Richwealth?', gu: 'તમે Richwealth સાથે કેટલાં વર્ષ જોડાયેલા રહેવાનું વિચારો છો?', hi: 'आप Richwealth के साथ कितने साल जुड़े रहने की सोचते हैं?' },
        opts: [
          O('lt3', 'Less than 3 years', '3 વર્ષથી ઓછું', '3 साल से कम'),
          O('3_5', '3 to 5 years', '3 થી 5 વર્ષ', '3 से 5 साल'),
          O('5_10', '5 to 10 years', '5 થી 10 વર્ષ', '5 से 10 साल'),
          O('life', 'For life, and my children after me', 'આખી જિંદગી, અને પછી મારાં બાળકો', 'पूरी ज़िंदगी, और मेरे बाद मेरे बच्चे'),
          O('unsure', 'Not sure yet', 'હજી નક્કી નથી', 'अभी पक्का नहीं'),
        ] },
      { id: 'matters_most', type: 'single', req: true,
        q: { en: 'What matters most to you in an investment?', gu: 'રોકાણમાં તમારા માટે સૌથી મહત્ત્વનું શું છે?', hi: 'निवेश में आपके लिए सबसे ज़रूरी क्या है?' },
        opts: [
          O('safety', 'My money stays safe', 'મારા પૈસા સુરક્ષિત રહે', 'मेरा पैसा सुरक्षित रहे'),
          O('on_time', 'Payout on the same date every month', 'દર મહિને એ જ તારીખે પેઆઉટ', 'हर महीने उसी तारीख़ को पेआउट'),
          O('higher', 'A higher payout', 'વધુ પેઆઉટ', 'ज़्यादा पेआउट'),
          O('liquidity', 'Getting my money back quickly when needed', 'જરૂર પડે ત્યારે પૈસા ઝડપથી પાછા મળે', 'ज़रूरत पड़ने पर पैसा जल्दी वापस मिले'),
          O('property', 'Backing of real property', 'સાચી પ્રોપર્ટીનો આધાર', 'असली प्रॉपर्टी का सहारा'),
        ] },
      { id: 'payout_satisfaction', type: 'single', req: true,
        q: { en: 'How do you feel about the payout you receive today?', gu: 'આજે મળતા પેઆઉટ વિશે તમને કેવું લાગે છે?', hi: 'आज मिलने वाले पेआउट के बारे में आपको कैसा लगता है?' },
        opts: [
          O('very', 'Very happy', 'ખૂબ ખુશ', 'बहुत खुश'),
          O('happy', 'Happy', 'ખુશ', 'खुश'),
          O('ok', 'It is fine', 'ઠીક છે', 'ठीक है'),
          O('more', 'I expected more', 'મને વધુની અપેક્ષા હતી', 'मुझे ज़्यादा की उम्मीद थी'),
        ] },
      { id: 'payout_on_time', type: 'single', req: true,
        q: { en: 'Does your payout reach your bank on the promised date?', gu: 'શું તમારું પેઆઉટ વચન આપેલી તારીખે બેંકમાં આવે છે?', hi: 'क्या आपका पेआउट वादे की तारीख़ पर बैंक में आता है?' },
        opts: [
          O('always', 'Always', 'હંમેશા', 'हमेशा'),
          O('mostly', 'Mostly', 'મોટે ભાગે', 'ज़्यादातर'),
          O('sometimes_late', 'Sometimes late', 'ક્યારેક મોડું', 'कभी-कभी देर से'),
          O('often_late', 'Often late', 'ઘણી વાર મોડું', 'अक्सर देर से'),
        ] },
      { id: 'invest_more', type: 'single', req: true,
        q: { en: 'Are you planning to invest more with us in the next 12 months?', gu: 'શું તમે આવતા 12 મહિનામાં અમારી સાથે વધુ રોકાણ કરવાનું વિચારો છો?', hi: 'क्या आप अगले 12 महीनों में हमारे साथ और निवेश करने की सोच रहे हैं?' },
        opts: [
          O('yes', 'Yes', 'હા', 'हाँ'),
          O('maybe', 'Maybe', 'કદાચ', 'शायद'),
          O('no', 'No', 'ના', 'नहीं'),
        ] },
    ],
  },

  /* ---------------------------------------------------------------- 6 */
  {
    id: 'service',
    title: { en: 'What you want from us', gu: 'તમે અમારી પાસેથી શું ઇચ્છો છો', hi: 'आप हमसे क्या चाहते हैं' },
    intro: {
      en: 'Tell us what to keep, what to add and what to change.',
      gu: 'અમને કહો શું ચાલુ રાખવું, શું ઉમેરવું અને શું બદલવું.',
      hi: 'हमें बताइए क्या जारी रखें, क्या जोड़ें और क्या बदलें।',
    },
    qs: [
      { id: 'contact_pref', type: 'single', req: true,
        q: { en: 'How often would you like your RM to contact you?', gu: 'તમે ઇચ્છો છો કે RM તમારો કેટલી વાર સંપર્ક કરે?', hi: 'आप चाहते हैं कि RM आपसे कितनी बार संपर्क करें?' },
        opts: [
          O('weekly', 'Every week', 'દર અઠવાડિયે', 'हर हफ़्ते'),
          O('monthly', 'Once a month', 'મહિનામાં એક વાર', 'महीने में एक बार'),
          O('quarterly', 'Once in 3 months', '3 મહિનામાં એક વાર', '3 महीने में एक बार'),
          O('when_needed', 'Only when there is something new', 'ફક્ત કંઈ નવું હોય ત્યારે', 'केवल जब कुछ नया हो'),
        ] },
      { id: 'contact_mode', type: 'multi',
        q: { en: 'How do you prefer to be contacted?', gu: 'તમને કઈ રીતે સંપર્ક કરવો ગમે?', hi: 'आप किस तरह संपर्क पसंद करते हैं?' },
        opts: [
          O('call', 'Phone call', 'ફોન કૉલ', 'फ़ोन कॉल'),
          O('whatsapp', 'WhatsApp message', 'WhatsApp મેસેજ', 'WhatsApp मैसेज'),
          O('visit', 'Visit at home or work', 'ઘરે કે કામના સ્થળે મુલાકાત', 'घर या काम की जगह पर मुलाक़ात'),
          O('office', 'I visit the office', 'હું ઑફિસ આવું', 'मैं ऑफ़िस आऊँ'),
          O('video', 'Video call', 'વિડિયો કૉલ', 'वीडियो कॉल'),
        ] },
      { id: 'want_services', type: 'multi', req: true,
        q: { en: 'Which of these would make your experience better?', gu: 'આમાંથી શું તમારો અનુભવ વધુ સારો બનાવશે?', hi: 'इनमें से क्या आपका अनुभव और अच्छा बनाएगा?' },
        hint: { en: 'Tick all that apply.', gu: 'લાગુ પડે તે બધા પર ટિક કરો.', hi: 'जो लागू हों, सब पर टिक करें।' },
        opts: [
          O('statement', 'A monthly statement on WhatsApp', 'WhatsApp પર માસિક સ્ટેટમેન્ટ', 'WhatsApp पर मासिक स्टेटमेंट'),
          O('app', 'A mobile app to see all my investments', 'બધાં રોકાણ જોવા મોબાઇલ ઍપ', 'सभी निवेश देखने के लिए मोबाइल ऐप'),
          O('payout_alert', 'A message on the day my payout is sent', 'પેઆઉટ મોકલાય તે દિવસે મેસેજ', 'पेआउट भेजे जाने के दिन मैसेज'),
          O('tds_on_time', 'TDS certificates on time', 'સમયસર TDS સર્ટિફિકેટ', 'समय पर TDS सर्टिफ़िकेट'),
          O('fast_help', 'Faster answers to my questions', 'મારા પ્રશ્નોના ઝડપી જવાબ', 'मेरे सवालों के जल्दी जवाब'),
          O('yearly_meet', 'A yearly face-to-face meeting', 'વર્ષમાં એક વાર રૂબરૂ મુલાકાત', 'साल में एक बार आमने-सामने मुलाक़ात'),
          O('investor_meet', 'Investor family meets', 'રોકાણકાર પરિવાર મિલન', 'निवेशक परिवार मिलन'),
          O('founders_live', 'Live sessions with the founders', 'સ્થાપકો સાથે લાઇવ સેશન', 'संस्थापकों के साथ लाइव सेशन'),
          O('site_visit', 'Visits to our office and projects', 'ઑફિસ અને પ્રોજેક્ટની મુલાકાત', 'ऑफ़िस और प्रोजेक्ट का दौरा'),
          O('helpline', 'One helpline number that always answers', 'હંમેશા જવાબ આપે તેવો એક હેલ્પલાઇન નંબર', 'हमेशा जवाब देने वाला एक हेल्पलाइन नंबर'),
        ] },
      { id: 'want_to_see', type: 'multi', req: true,
        q: { en: 'What should Richwealth show you more openly?', gu: 'Richwealth એ તમને વધુ ખુલ્લેઆમ શું બતાવવું જોઈએ?', hi: 'Richwealth को आपको और खुलकर क्या दिखाना चाहिए?' },
        opts: [
          O('where_invested', 'Where my money is put to work', 'મારા પૈસા ક્યાં કામે લાગે છે', 'मेरा पैसा कहाँ काम में लगता है'),
          O('growth', 'How the company is growing', 'કંપની કેવી રીતે વધી રહી છે', 'कंपनी कैसे बढ़ रही है'),
          O('projects', 'Photos and progress of property projects', 'પ્રોપર્ટી પ્રોજેક્ટના ફોટા અને પ્રગતિ', 'प्रॉपर्टी प्रोजेक्ट की तस्वीरें और प्रगति'),
          O('team', 'Who the team is, and who to call for what', 'ટીમ કોણ છે અને શેના માટે કોને ફોન કરવો', 'टीम कौन है और किस काम के लिए किसे कॉल करें'),
          O('safety', 'How my money is kept safe', 'મારા પૈસા કેવી રીતે સુરક્ષિત રખાય છે', 'मेरा पैसा कैसे सुरक्षित रखा जाता है'),
          O('enough', 'I already see enough', 'મને પૂરતું દેખાય છે', 'मुझे पहले से काफ़ी दिखता है'),
        ] },
      { id: 'rate_overall', type: 'scale', req: true,
        q: { en: 'Overall, how well does Richwealth look after you?', gu: 'એકંદરે, Richwealth તમારી કેટલી સારી સંભાળ રાખે છે?', hi: 'कुल मिलाकर, Richwealth आपका कितना अच्छा ध्यान रखता है?' }, opts: SCALE5 },
      { id: 'change_one', type: 'textarea',
        q: { en: 'If you could change one thing in our system, what would it be?', gu: 'જો તમે અમારી સિસ્ટમમાં એક વસ્તુ બદલી શકો, તો તે શું હોય?', hi: 'अगर आप हमारी व्यवस्था में एक चीज़ बदल सकें, तो वह क्या होगी?' },
        hint: { en: 'Write in any language.', gu: 'કોઈ પણ ભાષામાં લખો.', hi: 'किसी भी भाषा में लिखें।' } },
      { id: 'keep_one', type: 'textarea',
        q: { en: 'What do you like most about Richwealth, that we must never change?', gu: 'Richwealth ની કઈ વાત તમને સૌથી વધુ ગમે છે, જે અમારે ક્યારેય ન બદલવી?', hi: 'Richwealth की कौन-सी बात आपको सबसे अच्छी लगती है, जो हमें कभी नहीं बदलनी चाहिए?' } },
    ],
  },

  /* ---------------------------------------------------------------- 7 */
  {
    id: 'trust',
    title: { en: 'Your trust in us', gu: 'અમારા પરનો તમારો ભરોસો', hi: 'हम पर आपका भरोसा' },
    intro: {
      en: 'Two last questions before the review page.',
      gu: 'રિવ્યૂ પેજ પહેલાં છેલ્લા બે પ્રશ્નો.',
      hi: 'रिव्यू पेज से पहले आख़िरी दो सवाल।',
    },
    qs: [
      { id: 'nps', type: 'nps', req: true,
        q: { en: 'How likely are you to recommend Richwealth to a friend or relative?', gu: 'તમે Richwealth ની ભલામણ મિત્ર કે સગાને કરો તેની કેટલી શક્યતા છે?', hi: 'आप Richwealth की सिफ़ारिश किसी दोस्त या रिश्तेदार से करें, इसकी कितनी संभावना है?' },
        low: { en: '0 = not at all', gu: '0 = બિલકુલ નહીં', hi: '0 = बिल्कुल नहीं' },
        high: { en: '10 = certainly', gu: '10 = ચોક્કસ', hi: '10 = ज़रूर' } },
      { id: 'msg_founders', type: 'textarea',
        q: { en: 'Anything you want to tell Jiten Modhvadia and Piyush Modhwadia directly?', gu: 'જીતેન મોઢવાડિયા અને પીયૂષ મોઢવાડિયાને સીધું કંઈ કહેવું છે?', hi: 'जितेन मोढवाडिया और पीयूष मोढवाडिया से सीधे कुछ कहना है?' },
        hint: { en: 'The founders read every message themselves.', gu: 'સ્થાપકો દરેક મેસેજ જાતે વાંચે છે.', hi: 'संस्थापक हर संदेश खुद पढ़ते हैं।' } },
      { id: 'callback', type: 'single',
        q: { en: 'Would you like a call from the founders\' office about your feedback?', gu: 'તમારા પ્રતિભાવ વિશે સ્થાપકોની ઑફિસ તરફથી ફોન જોઈએ છે?', hi: 'आपकी राय के बारे में संस्थापकों के कार्यालय से कॉल चाहिए?' },
        opts: [
          O('yes', 'Yes, please call me', 'હા, મને ફોન કરો', 'हाँ, मुझे कॉल करें'),
          O('no', 'No, thank you', 'ના, આભાર', 'नहीं, धन्यवाद'),
        ] },
    ],
  },
];

/* ---- Google review page --------------------------------------------- */
const GOOGLE_REVIEW_URL = 'https://g.page/r/CYE6YiPlxrNpEAE/review';

/* Statements a client can tick if they are true for them. Ticked lines become
   a draft in the client's own language, which they read, edit and post themselves. */
const REVIEW_LINES = [
  O('on_time', 'My payout comes on time every month.', 'મારું પેઆઉટ દર મહિને સમયસર આવે છે.', 'मेरा पेआउट हर महीने समय पर आता है।'),
  O('trust', 'I trust Richwealth with my family\'s savings.', 'મારા પરિવારની બચત માટે મને Richwealth પર ભરોસો છે.', 'मुझे अपने परिवार की बचत के लिए Richwealth पर भरोसा है।'),
  O('family', 'They treat us like family, with wishes and gifts on every festival.', 'તેઓ અમને પરિવારની જેમ રાખે છે, દરેક તહેવારે શુભેચ્છા અને ભેટ સાથે.', 'वे हमें परिवार की तरह रखते हैं, हर त्योहार पर शुभकामनाओं और उपहारों के साथ।'),
  O('team', 'The team is polite and always helpful.', 'ટીમ વિનમ્ર છે અને હંમેશા મદદ કરે છે.', 'टीम विनम्र है और हमेशा मदद करती है।'),
  O('clear', 'Everything is explained clearly, without hidden terms.', 'બધું સ્પષ્ટ સમજાવે છે, કોઈ છુપી શરત વગર.', 'सब कुछ साफ़ समझाते हैं, बिना किसी छुपी शर्त के।'),
  O('founders', 'The founders are easy to reach and listen to us.', 'સ્થાપકો સરળતાથી મળે છે અને અમારી વાત સાંભળે છે.', 'संस्थापक आसानी से मिलते हैं और हमारी बात सुनते हैं।'),
  O('income', 'It gives my home a steady monthly income.', 'તેનાથી મારા ઘરને નિયમિત માસિક આવક મળે છે.', 'इससे मेरे घर को नियमित मासिक आमदनी मिलती है।'),
  O('recommend', 'I have recommended Richwealth to my friends.', 'મેં મારા મિત્રોને Richwealth ની ભલામણ કરી છે.', 'मैंने अपने दोस्तों को Richwealth की सिफ़ारिश की है।'),
];

const REVIEW_STATUS = [
  O('new', 'I posted a new review just now', 'મેં હમણાં નવો રિવ્યૂ મૂક્યો', 'मैंने अभी नया रिव्यू डाला'),
  O('updated', 'I already had a review and I updated it', 'મારો રિવ્યૂ પહેલેથી હતો, મેં તેને અપડેટ કર્યો', 'मेरा रिव्यू पहले से था, मैंने उसे अपडेट किया'),
  O('same', 'I already have a review and I am keeping it the same', 'મારો રિવ્યૂ પહેલેથી છે, તેને એમ જ રાખું છું', 'मेरा रिव्यू पहले से है, उसे वैसा ही रख रहा/रही हूँ'),
  O('later', 'I will post it later', 'હું પછી મૂકીશ', 'मैं बाद में डालूँगा/डालूँगी'),
];
