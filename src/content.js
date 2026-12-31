// ★ 只需要改这个文件里的文字和链接，改完运行：python3 build.py
// 双语：tr("英文","中文")。右上角的按钮会在两种语言之间切换。
// 照片放进 photos/ 文件夹，写成 {src:"photos/xxx.jpg", alt:tr("英文描述","中文描述")}。
// body 里的 \n 表示换一段。hobby：写上后卡片会出现 "ME TOO!" 按钮，通关时访客会看到和你的共同爱好。
const tr=(en,zh)=>({en,zh});
const SITE = {
  greeting: tr("Hi, I'm","你好，我是"),
  name: ["RAQUEL","CHEN"],
  email: "siruic@uchicago.edu",
  guestbookUrl: "https://script.google.com/macros/s/AKfycbxjlKLV6Gz-B84KoR9TV11F6CgE3MgKo54kzwn0BzkilvzEb-9Zrx7Ur6KSBdEAoqAIgg/exec",  // 留言板后台（Google 表格）；留空时留言只存在访客自己的设备上
  resumeUrl: "resume.pdf",  // 仓库根目录的 resume.pdf（已去掉电话号码），直接覆盖同名文件就能更新
  contact: { title:tr("Say hi!","来打个招呼！"), body:tr("Found something we both like? Tell me!","要是发现我们喜欢同一样东西，一定要告诉我。"), links:[["siruic@uchicago.edu","mailto:siruic@uchicago.edu"]] },
  hello: [
    [tr("Home","走过的家"),tr("Hangzhou → Vancouver → LA → Chicago","杭州 → 温哥华 → 洛杉矶 → 芝加哥")],
    [tr("Right now","此刻"),tr("Grad student in Data Science","在读数据科学研究生")],
    [tr("I love making","爱做的事"),tr("Little tools that brighten your day","让人心情亮起来的小工具")],
    [tr("On weekends","周末"),tr("Sitcoms, silicone squishies, coffee, and mystery novels","情景喜剧，硅胶捏捏，咖啡，悬疑小说")],
    [tr("Friends say I'm","朋友说我"),tr("Chatty, always smiling, serious about food, and very colorful","话痨，爱笑，很懂吃，一身明亮的颜色")],
  ],
  secrets: [
    tr("The first set of wheels I ever mastered was a scooter.","人生第一辆“座驾”，是滑板车。"),
    tr("I'm afraid of heights. No Ferris wheels, no roller coasters. (Yes, I put both on my summer island. They're for looking at.)","我恐高，摩天轮和过山车，都只敢远远地看。（没错，夏天的岛上两样都有，是摆给你看的。）"),
    tr("Soup is my favorite part of any meal. Everything else is a side dish.","一桌好菜，我先找汤。其余的，都算配菜。"),
    tr("When I study, it's instrumental music only.","读书的时候，只听没有歌词的音乐。"),
  ],
  // 顺序：左上春、右上夏、左下秋、右下冬
  zones: {
    hangzhou:{ label:tr("Once Upon a Spring","春水初生"), small:tr("About me","关于我"), from:tr("Hangzhou","杭州"), say:tr("My story starts here!","故事，从这里开始。") },
    la:{ label:tr("La La Land","爱乐之夏"), small:tr("Projects","我的作品"), from:tr("Los Angeles","洛杉矶"), say:tr("I make things here!","把点子，一个个做成真的。") },
    vancouver:{ label:tr("Fall Into Place","水到秋成"), small:tr("Experience","我的经历"), from:tr("Vancouver","温哥华"), say:tr("What I’ve learned so far","一路走来，捡到的道理。") },
    chicago:{ label:tr("Happily Ever Winter","围炉冬话"), small:tr("Hobbies","我的爱好"), from:tr("Chicago","芝加哥"), say:tr("My cozy little corner.","外面下雪，里面有光。") },
  },
  items: [
    { zone:"hangzhou", icon:"home", color:"pink", label:tr("GROWING UP","家乡"), title:tr("Growing up in Hangzhou","江南忆，最忆是杭州"),
      body:tr("Hangzhou is my hometown and my favorite city in the world: willows in spring, lotus in summer, osmanthus in fall, plum blossoms in winter. After nearly a decade abroad, it's still the first place I want to go whenever I get time off.\nCome visit, and I'll take you to a West Lake sunset, the tea fields near Lingyin Temple, and my favorite local spots for breakfast!",
        "杭州是我的家乡，也是全世界我最爱的城市。春看柳，夏赏荷，秋闻桂，冬寻梅。离家快十年了，每逢放假，第一个想回的地方，还是这里。\n你若来，我带你去西湖边等一场日落，去灵隐寺旁的茶田走一走，再去吃一顿我私藏的本地早餐！"),
      photos:[{src:"photos/hangzhou-west-lake.jpg", alt:tr("Sunset over the lake in Hangzhou","湖上落日")},{src:"photos/hangzhou-noodles.jpg", alt:tr("Two big bowls of noodle soup","两大碗汤面")}] },
    { zone:"hangzhou", icon:"book", color:"teal", label:tr("SCHOOL DAYS","求学记"), title:tr("Where I studied","一路读来"),
      list:[[tr("High school","高中"),"Semiahmoo Secondary School"],[tr("Bachelor's","本科"),tr("University of Southern California","南加州大学")],[tr("Master's","硕士"),tr("University of Chicago","芝加哥大学")]], body:tr("What all that moving taught me:","搬过那么多次家，才慢慢知道："), points:[
        [tr("I'm a packing pro.","打包，我是专业的。"),tr("I can box up my whole life and put it all back in no time. A few everyday things have come with me from China to Canada to the US, and they make any new room feel like mine.","把整个生活收进箱子，再一件件放回原位，用不了多久。有几样日常小物，陪我从中国到加拿大，又到美国。它们一摆好，陌生的房间就有了家的样子。")],
        [tr("I settle in fast.","落地，就能生根。"),tr("New place, new streets, same me. I find my rhythm quickly.","新的城市，新的街道，还是那个我。走着走着，脚步就有了自己的节奏。")],
        [tr("I like my own company.","一个人，也很好。"),tr("I learned to be alone, and then I learned to enjoy it.","起初是学着独处，后来是真心喜欢。")]] },
    { zone:"hangzhou", icon:"heart", color:"gold", label:tr("ME NOW","此刻的我"), title:tr("Hi, I'm Raquel!","你好，我是 Raquel！"), lead:true,
      photos:[{src:"photos/raquel.jpg", alt:tr("Raquel smiling in a café with a drink","Raquel 在咖啡馆里，面前放着一杯饮料")}],
      body:tr("My legal name is Sirui Chen.\nI talk a lot and laugh even more. I'm an ESFJ, but I don't actually love going out all the time. I'd rather spend a whole evening with one good friend, talking about everything.\nI like helping people. If having me around means something to you, that's the best compliment I can get.\nI also love TV that doesn't make me think too hard. Good Luck Charlie was the first American show I got into, and I've since moved on to Young Sheldon and Modern Family. I love creative cartoons too, like Rick and Morty.\nIf you like any of this too, please say hi!",
        "证件上的名字，是 Sirui Chen。\n我话多，笑更多。明明是 ESFJ，却不爱天天往外跑。比起满屋子的热闹，我更想和一个好朋友坐上一整晚，从天南聊到海北。\n我喜欢帮别人的忙。要是你觉得“有你在，真好”，那就是我能收到的最好的夸奖。\n看剧，我只挑不费脑子的。第一部入坑的美剧是《查莉成长日记》，后来又看起了《小谢尔顿》和《摩登家庭》。脑洞大的动画我也爱，比如《瑞克和莫蒂》。\n这里面要是也有你喜欢的，快来和我打个招呼！") },

    // cover：项目截图；留空时显示可以点开的像素信封
    { zone:"la", icon:"mail", color:"pink", label:tr("GREETING CARD","贺卡"), title:tr("Card Studio","心意卡"), cover:"photos/card-studio.jpg",
      body:tr("Tell it who the card is for, and it designs a few for you. Change the words, add a photo, download it, and send it to someone you love.","告诉它这张卡要送给谁，它便为你搭好几种样子。改几句话，添一张照片，下载下来，把心意送给你爱的人。"), points:[
        [tr("Anyone can use it.","老少皆宜。"),tr("I kept grandparents and little kids in mind, so the buttons are big and the words are simple.","做的时候，心里想着爷爷奶奶和小朋友。所以按钮大大的，话也说得简单。")],
        [tr("It's free, with no sign-up.","免费，也不用注册。"),tr("Your cards and photos stay in your own browser.","贺卡和照片，都只留在你自己的浏览器里。")],
        [tr("It speaks two languages.","中文英文，都会说。"),tr("It opens in Chinese. Tap English at the top to switch.","打开是中文，点一下顶部的 English，就换成英文。")]], tags:[tr("Made for fun","为开心而做"),"English + 中文"],
      links:[[tr("Make a card","做一张贺卡"),"https://card-studio.card-studio-ai-worker.workers.dev"],[tr("See the code","看看代码"),"https://github.com/siruic2004/greeting-card-studio"]] },
    { zone:"la", icon:"star", color:"gold", label:tr("COMING SOON","敬请期待"), title:tr("Still in the oven","火候未到"), body:tr("I'm making another little tool to lift your mood. Come back soon!","又一个让人心情变好的小工具，正在慢慢烤。过阵子再来，就能闻到香味了！") },
    { zone:"la", icon:"bolt", color:"teal", label:tr("COMING SOON","敬请期待"), title:tr("Just an idea for now","留白"), body:tr("This spot is saved for whatever I get excited about next.","这一格先空着，留给下一个让我心动的念头。") },

    // 按时间顺序，从最早的开始
    { zone:"vancouver", icon:"bag", color:"teal", label:tr("ONECHANCE","壹网壹创"), title:tr("ONECHANCE","壹网壹创"),
      list:[[tr("Data Analytics Intern","数据分析实习生"),tr("Hangzhou, May to July 2024","杭州，2024 年 5 月至 7 月")]], body:tr("An online shopping company in my hometown. I looked for the shops with the most room to grow, and taught a weekly report to mostly check itself.","家乡的一家电商公司。我在数据里寻找最有潜力的店铺，还教会了一份周报自己检查自己（大多数时候）。"), takeaway:tr("If a boring job comes back every week, teach it to a computer. Computers never sigh.","每周都要重来一遍的活儿，就交给电脑吧。它从不叹气。") },
    { zone:"vancouver", icon:"star", color:"pink", label:tr("IQIYI","爱奇艺"), title:tr("IQIYI","爱奇艺"),
      list:[[tr("Operations Analytics Intern","运营分析实习生"),tr("Toronto, July to September 2024","多伦多，2024 年 7 月至 9 月")]], body:tr("A big streaming site for shows and movies. I studied who finishes a show, who wanders off halfway, and why paying members leave. I had more than 15,000 survey answers to dig through.","一个装满故事的影视平台。我研究谁一路追到大结局，谁看到一半悄悄走开，会员又为什么不再续费。线索，藏在一万五千多份问卷里。"), takeaway:tr("I went looking for a deep, mysterious reason people leave. The top answer was the price. Sometimes you can just ask. (Sadly, watching sitcoms all day does not count as research.)","我以为每一次离开，都有千回百转的理由。结果排在第一的，是价格。有些事，开口问一句就知道了。（可惜，整天看情景喜剧不算做研究。）") },
    { zone:"vancouver", icon:"peak", color:"gold", label:"CREDIT ONE BANK", title:"CREDIT ONE BANK",
      list:[[tr("Credit Risk Intern","信用风险实习生"),tr("Las Vegas, June to August 2025","拉斯维加斯，2025 年 6 月至 8 月")]], body:tr("A credit card bank in the desert. I helped test what could happen if it said yes to more people, and investigated why customers close their cards. I also got a six-hour weekly report down to 45 minutes.","一家开在沙漠里的信用卡银行。我帮忙推演，如果对更多人点头，会发生什么；也一路追查，客户为什么转身销卡。还有一份要做六小时的周报，被我缩到了 45 分钟。"), takeaway:tr("The obvious suspect was the annual fee. It was innocent! The real culprit was the credit limit. Data work is a mystery novel with more spreadsheets.","头号嫌疑人是年费，查到最后，它是清白的！真凶是信用额度。所谓数据工作，不过是一本表格多了点的悬疑小说。") },

    // 每本书是 src/books/ 里的一个 .md 文件，中文版在 src/books/zh/ 里，文件名相同
    { zone:"chicago", icon:"book", color:"gold", label:tr("BOOKS","书架"), title:tr("My bookshelf","枕边悬案"), body:tr("Fun fact: I loved these two so much that I wrote my high school Extended Essay on them. The limit was 4,000 words. I used 3,999.","这两本书，我爱到把高中的 IB 拓展论文也写成了它们。上限 4,000 词，我写了 3,999。剩下那一个，留作悬念。"), shelf:true, hobby:tr("mystery novels","悬疑小说") },
    { zone:"chicago", icon:"tv", color:"teal", label:tr("MOVIES & SHOWS","影视"), title:tr("My watchlist","今晚看什么"), body:tr("My one rule: it shouldn't make me think too hard.","原则只有一条：不许费脑子。"), points:[
        [tr("Good Luck Charlie","《查莉成长日记》"),tr("The first American show I got into.","美剧的大门，是它替我推开的。")],
        [tr("Young Sheldon + Modern Family","《小谢尔顿》和《摩登家庭》"),tr("What I moved on to next.","后来常去串门的两家人。")],
        [tr("Rick and Morty","《瑞克和莫蒂》"),tr("Because I love a creative cartoon.","脑洞越大，我越喜欢。")],
        [tr("Crayon Shin-chan","《蜡笔小新》"),tr("I'll always love cheerful little Shin-chan! My favorite cartoon to watch while I eat.","永远喜欢乐观的新酱！最喜欢在吃饭的时候看的动画片。")],
        [tr("Fun fact","Fun fact"),tr("My USC application asked for my favorite movie. I wrote Crayon Shin-chan: The Adult Empire Strikes Back.","申请 USC 时要写最爱的电影，我写的就是《蜡笔小新：大人帝国的反击》。")]], hobby:tr("easygoing TV","轻松的电视剧") },
    // 每首歌是 src/songs/ 里的一个 .md 文件，中文版在 src/songs/zh/ 里，文件名相同
    { zone:"chicago", icon:"note", color:"pink", label:tr("MUSIC","音乐"), title:tr("Songs I love","我喜欢的歌"), body:tr("Pick a record to play the song and read why I love it.","点开一张唱片，可以听歌，也可以看我为什么喜欢它。"), songs:true, hobby:tr("music","音乐") },
    { zone:"chicago", icon:"plane", color:"coral", label:tr("TRAVEL","旅行"), title:tr("Where I've been","我去过的地方"),
      intro:tr("Thanks to the generous sponsorship of one very kind couple, I've been able to visit all of these places!","感谢好心夫妇的资助，让我可以去到以下地方！"),
      list:[[tr("Asia","亚洲"),tr("Japan, South Korea, Singapore, Thailand, Vietnam","日本，韩国，新加坡，泰国，越南")],[tr("Europe","欧洲"),tr("Spain, Portugal, Switzerland, France, the UK","西班牙，葡萄牙，瑞士，法国，英国")],[tr("Oceania","大洋洲"),tr("Australia","澳大利亚")],[tr("North America","北美洲"),tr("Canada, the US","加拿大，美国")]],
      points:[[tr("Travel wish","旅行愿望"),tr("One day, I hope to get to Africa through my own hard work and see the Great Migration!","希望未来通过自己的努力，能够去非洲看动物大迁移！")]], hobby:tr("travel","旅行") },
    { zone:"chicago", icon:"mail", color:"teal", label:tr("GUESTBOOK","留言板"), title:tr("Leave me a note","留句话再走吧"), guestbook:true },
  ],
};
