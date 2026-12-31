// ★ 只需要改这个文件里的文字和链接，改完运行：python3 build.py
// 双语：tr("英文","中文")。改文案时中英文要一起改。右上角的按钮会在两种语言之间切换。
// 照片放进 photos/ 文件夹，写成 {src:"photos/xxx.jpg", alt:tr("英文描述","中文描述")}。
// body 里的 \n 表示换一段。hobby：写上后卡片会出现 "ME TOO!" 按钮，通关时访客会看到和你的共同爱好。
const tr=(en,zh)=>({en,zh});
const SITE = {
  greeting: tr("Hi, I'm","你好，我是"),
  name: ["RAQUEL","CHEN"],
  email: "Rq.csr0313@gmail.com",
  guestbookUrl: "https://script.google.com/macros/s/AKfycbxjlKLV6Gz-B84KoR9TV11F6CgE3MgKo54kzwn0BzkilvzEb-9Zrx7Ur6KSBdEAoqAIgg/exec",  // 留言板后台（Google 表格）；留空时留言只存在访客自己的设备上
  resumeUrl: "resume.pdf",  // 仓库根目录的 resume.pdf（已去掉电话号码），直接覆盖同名文件就能更新
  contact: { title:tr("Say hi!","来打个招呼！"), body:tr("If we like the same things, you have to tell me! (I can't wait to talk about them.)","要是发现咱俩喜欢的东西一样，一定要跟我说啊！（迫不及待找人讨论）"), links:[["Rq.csr0313@gmail.com","mailto:Rq.csr0313@gmail.com"]] },
  hello: [
    [tr("I've lived in","呆过的城市"),tr("Hangzhou → Vancouver → LA → Chicago","杭州 → 温哥华 → 洛杉矶 → 芝加哥")],
    [tr("Right now","此刻"),tr("Grad student, still loading","研究生ING")],
    [tr("I love making","爱做的事"),tr("Little tools that brighten your day","让人心情亮起来的小工具")],
    [tr("On weekends","周末会干的事"),tr("Sitcoms, squishies, coffee, and mystery novels","情景喜剧，捏捏，咖啡，悬疑小说")],
    [tr("Friends say I'm","朋友说我"),tr("Chatty, always giggling, good at finding food, and dressed in every color","话痨，笑呵呵，懂吃，穿的五颜六色")],
  ],
  secrets: [
    tr("The first set of wheels I ever mastered was a scooter.","人生第一辆“座驾”，是滑板车。"),
    tr("I'm afraid of heights. No Ferris wheels, no roller coasters. (Yes, I put both on my summer island. They're for looking at.)","我恐高，摩天轮和过山车，都只敢远远地看。（没错，夏天的岛上两样都有，是摆给你看的。）"),
    tr("Soup is my favorite part of any meal. Everything else is a side dish.","一桌好菜，我先找汤。其余的，都算配菜。"),
    tr("When I study, it's instrumental music only.","读书的时候，只听没有歌词的音乐。"),
  ],
  // 顺序：左上春、右上夏、左下秋、右下冬
  zones: {
    hangzhou:{ label:tr("Once Upon a Spring","春水初生"), small:tr("About me","关于我"), from:tr("Hangzhou","杭州"), say:tr("First things first: who am I?","先认识一下，我是谁") },
    la:{ label:tr("La La Land","爱乐之夏"), small:tr("Projects","我的作品"), from:tr("Los Angeles","洛杉矶"), say:tr("I made a few little tools (\u2060๑\u2060´\u2060ᵕ\u2060`\u2060)","做了一些小工具 (\u2060๑\u2060´\u2060ᵕ\u2060`\u2060)") },
    vancouver:{ label:tr("Fall Into Place","水到秋成"), small:tr("Experience","我的经历"), from:tr("Vancouver","温哥华"), say:tr("Unlocking my little life map","人生小地图解锁中") },
    chicago:{ label:tr("Happily Ever Winter","围炉冬话"), small:tr("Hobbies","我的爱好"), from:tr("Chicago","芝加哥"), say:tr("Maybe we have the same taste!","或许我们有同样的品味") },
  },
  items: [
    { zone:"hangzhou", icon:"home", color:"pink", label:tr("GROWING UP","家乡"), title:tr("Growing up in Hangzhou","江南忆，最忆是杭州"),
      body:tr("Hangzhou is my hometown and my favorite city in the world: willows in spring, lotus in summer, osmanthus in fall, plum blossoms in winter. I've been studying abroad for almost ten years, and I still go home every time I get a long break.\nEveryone should come visit! I'll take you to watch the sunset at West Lake, walk through the tea fields near Lingyin Temple, and eat at my secret local breakfast spot. Savory soy milk is the best!",
        "杭州是我的家乡，也是全世界我最爱的城市。春看柳，夏赏荷，秋闻桂，冬寻梅。出国求学快10年了，但每次有机会放长假我都要回家。\n欢迎大家都来杭州玩！我可以带你去西湖边看一场日落，去灵隐寺旁的茶田走一走，再去吃一顿我私藏的本地早餐！咸豆浆赛高！"),
      photos:[{src:"photos/hangzhou-west-lake.jpg", alt:tr("Sunset over the lake in Hangzhou","湖上落日")},{src:"photos/hangzhou-noodles.jpg", alt:tr("Two big bowls of noodle soup","两大碗汤面")}] },
    { zone:"hangzhou", icon:"book", color:"teal", label:tr("SCHOOL DAYS","求学记"), title:tr("Where I studied","一路读来"),
      list:[[tr("High school","高中"),"Semiahmoo Secondary School"],[tr("Bachelor's","本科"),tr("University of Southern California","南加州大学")],[tr("Master's","硕士"),tr("University of Chicago","芝加哥大学")]] },
    { zone:"hangzhou", icon:"heart", color:"gold", label:tr("ME NOW","此刻的我"), title:tr("Hi, I'm Raquel!","你好，我是 Raquel！"), lead:true,
      photos:[{src:"photos/raquel.jpg", alt:tr("Raquel smiling in a café with a drink","Raquel 在咖啡馆里，面前放着一杯饮料")}],
      body:tr("My legal name is Sirui Chen.\nI talk a lot, and my MBTI is ESFJ. Still, I'm not big on crowded places. I'd rather spend a whole evening with one good friend, talking about everything under the sun.\nI like helping people. If you've ever thought “I'm so glad you're here,” that's the best compliment I can get.\nI also love easygoing shows that don't make me think too hard, variety shows included. The first American show I watched was Good Luck Charlie, and then I moved on to Young Sheldon and Modern Family. I love wildly creative cartoons too, like Rick and Morty. If you have more recommendations, tell me right now!",
        "证件上的名字，是 Sirui Chen。\n我是一个话很多的人，MBTI 是 ESFJ。不过，我不太喜欢去人特多的场合。比起满屋子的热闹，我更想和一个好朋友坐上一整晚，从天南聊到海北。\n我喜欢帮别人的忙。要是你觉得“有你在，真好”，那就是我能收到的最好的夸奖。\n生活中，我也喜欢看一些轻松愉快，不费脑的剧+综艺。我看的第一部美剧是《查莉成长日记》，后来又看起了《小谢尔顿》和《摩登家庭》。脑洞大的动画我也爱，比如《瑞克和莫蒂》。如果你有更多的推荐，快快告诉我。") },

    // cover：项目截图；留空时显示可以点开的像素信封
    { zone:"la", icon:"mail", color:"pink", label:tr("CARD APP","贺卡APP"), title:tr("Card Studio","心意卡"), cover:"photos/card-studio.jpg",
      body:tr("Tell it who the card is for, and it designs a few for you. Change the words, add a photo, download it, and send it to someone you love.","告诉它这张卡要送给谁，它便为你搭好几种样子。改几句话，添一张照片，下载下来，把心意送给你爱的人。"), points:[
        [tr("Anyone can use it.","老少皆宜。"),tr("I wanted kids and grandparents to be able to use it too, so I kept it simple on purpose.","做的时候，我考虑到孩子和老人家也能用，所以刻意做成了简单版，降低使用门槛。")],
        [tr("It's free, with no sign-up.","免费，也不用注册。"),tr("Your cards and photos stay in your own browser.","贺卡和照片，都只留在你自己的浏览器里。")],
        [tr("Switch between Chinese and English.","中英切换"),tr("It opens in Chinese. Tap English at the top to switch.","打开是中文，点一下顶部的 English，就换成英文。")]], tags:[tr("Made for fun","为开心而做"),"English + 中文"],
      links:[[tr("Make a card","做一张贺卡"),"https://card-studio.card-studio-ai-worker.workers.dev"],[tr("See the code","看看代码"),"https://github.com/siruic2004/greeting-card-studio"]] },
    { zone:"la", icon:"star", color:"gold", label:tr("COMING SOON","敬请期待"), title:tr("Still in the oven","火候未到"), body:tr("I'm making another little tool to lift your mood. Come back soon!","又一个让人心情变好的小工具，正在慢慢烤。过阵子再来，就能闻到香味了！") },
    { zone:"la", icon:"bolt", color:"teal", label:tr("COMING SOON","敬请期待"), title:tr("Just an idea for now","留白"), body:tr("This spot is saved for whatever I get excited about next.","这一格先空着，留给下一个让我心动的念头。") },

    // 按时间顺序，从最早的开始
    { zone:"vancouver", icon:"bag", color:"teal", label:tr("ONECHANCE","壹网壹创"), title:tr("ONECHANCE","壹网壹创"),
      list:[[tr("Data Analytics Intern","数据分析实习生"),tr("Hangzhou, May to July 2024","杭州，2024 年 5 月至 7 月")]], body:tr("My first internship ever, at an e-commerce company. I dug through the data for the shops with the most room to grow, and taught a weekly report to check itself (most of the time).","第一次实习，是在电商公司。我负责在数据里寻找最有潜力的店铺，还教会了一份周报自己检查自己（大多数时候）。"), takeaway:tr("If a job has to be redone every single week, hand it to a computer. It never gets tired of it.","每周都得重做一遍的活儿，就丢给电脑吧，反正它从来不嫌烦。") },
    { zone:"vancouver", icon:"star", color:"pink", label:tr("IQIYI","爱奇艺"), title:tr("IQIYI","爱奇艺"),
      list:[[tr("Operations Intern","运营实习生"),tr("Toronto, July to September 2024","多伦多，2024 年 7 月至 9 月")]], body:tr("One of Asia's major streaming platforms. I studied who makes it to the finale, who quietly wanders off halfway, and why members stop renewing. My proudest moment: I designed, collected, and analyzed more than 15,000 surveys, and made the slides for the mid-year user report. I also took a deep dive into the South American market. (So niche! They love over-the-top, dramatic soap operas.)","亚洲主流的影视平台。我负责研究：谁一路追到大结局，谁看到一半悄悄走开，会员又为什么不再续费。最骄傲的事：设计，采集，分析了一万五千多份调查问卷，为年中用户分析汇报制作了PPT，还深入了解了一下南美洲市场（好小众，他们最爱各种狗血抓马剧）。"), takeaway:tr("I thought every goodbye had a long, complicated story behind it. The number one reason turned out to be the price. Of course: good value is always a hot topic. (Sadly, watching sitcoms all day does not count as research.)","我以为每一次离开，都有千回百转的理由。结果排在第一的是价格……果然，性价比永远是hot topic。（可惜，整天看情景喜剧不算做研究。）") },
    { zone:"vancouver", icon:"peak", color:"gold", label:"CREDIT ONE BANK", title:"CREDIT ONE BANK",
      list:[[tr("Credit Risk Intern","信用风险实习生"),tr("Las Vegas, June to August 2025","拉斯维加斯，2025 年 6 月至 8 月")]], body:tr("A smaller bank that mainly serves people with low credit scores. I analyzed what would happen if it gave cards to more people, and investigated why our dear customers decided to leave us.","一家主做低信用群体的小众银行。我负责分析：如果给更多人发了卡，会发生什么；也一路追查，亲爱的客户们为什么选择离开我们。"), takeaway:tr("At first, everyone's prime suspect was the annual fee. In the end, it was innocent! The real culprit was low credit limits, which were driving longtime customers away. So really, data analysis is just a mystery novel with a few more spreadsheets.","一开始，大家认为头号嫌疑人是年费。查到最后，它是清白的！真凶是信用额度的局限，导致老客户流失。这么一看，数据分析，不过是一本表格多了点的悬疑小说。") },

    // 每本书是 src/books/ 里的一个 .md 文件，中文版在 src/books/zh/ 里，文件名相同
    { zone:"chicago", icon:"book", color:"gold", label:tr("BOOKS","书架"), title:tr("My bookshelf","枕边悬案"), body:tr("Welcome to my tiny library! I'll keep adding books I really love, with a few thoughts on each, and I hope to fill this shelf little by little. If one catches your eye, there's a link inside, so we can read it together.","欢迎来到我的小小书房！在这里，我会逐渐加入特别喜欢的书籍，写一些感受，希望自己可以把这个书架逐渐填满。如果看到你感兴趣的书，我会在里面附上链接，我们一起看。"), shelf:true, hobby:tr("mystery novels","悬疑小说") },
    { zone:"chicago", icon:"tv", color:"teal", label:tr("MOVIES & SHOWS","影视"), title:tr("My watchlist","今晚看什么"), body:tr("",""), points:[
        [tr("Good Luck Charlie","《查莉成长日记》"),tr("My first American show! A teacher had us watch it in middle school, and I still go looking for HD versions of it.","看的第一部美剧！初中时，老师让我们看的，我到现在还时不时去找高清资源。")],
        [tr("Young Sheldon + Modern Family","《小谢尔顿》和《摩登家庭》"),tr("Perfect with dinner, so much fun, and I love a big ensemble cast.","下饭，好看，喜欢群像")],
        [tr("Rick and Morty","《瑞克和莫蒂》"),tr("The wildest imagination out there, and surprisingly deep. A masterpiece to me.","脑洞第一名，又很深刻，我心目中的神剧。")],
        [tr("Crayon Shin-chan","《蜡笔小新》"),tr("I'll always love cheerful little Shin-chan! He's my childhood, and I keep rewatching the movies. The best part of having so many episodes: when you finish them all, you can start again from the beginning.\nFun fact: my USC application asked for my favorite movie. I wrote Crayon Shin-chan: The Adult Empire Strikes Back.","永远喜欢乐观的新酱！童年回忆，大电影系列一直在重刷。剧集多的好处就是从头看到尾后又可以从头重新刷一遍。\nFun fact：申请 USC 时要写最爱的电影，我写的就是《蜡笔小新：大人帝国的反击》。")]], hobby:tr("easygoing TV","轻松的电视剧") },
    // 每首歌是 src/songs/ 里的一个 .md 文件，中文版在 src/songs/zh/ 里，文件名相同
    { zone:"chicago", icon:"note", color:"pink", label:tr("MUSIC","音乐"), title:tr("Songs I love","我喜欢的歌"), body:tr("Pick a record to play the song and read why I love it.","点开一张唱片，可以听歌，也可以看我为什么喜欢它。"), songs:true, hobby:tr("music","音乐") },
    { zone:"chicago", icon:"plane", color:"coral", label:tr("TRAVEL","旅行"), title:tr("Where I've been","我去过的地方"),
      intro:tr("Thanks to the generous sponsorship of one very kind couple, I've been able to visit all of these places!","感谢好心夫妇的资助，让我可以去到以下地方！"),
      list:[[tr("Asia","亚洲"),tr("Japan, South Korea, Singapore, Thailand, Vietnam","日本，韩国，新加坡，泰国，越南")],[tr("Europe","欧洲"),tr("Spain, Portugal, Switzerland, France, the UK","西班牙，葡萄牙，瑞士，法国，英国")],[tr("Oceania","大洋洲"),tr("Australia","澳大利亚")],[tr("North America","北美洲"),tr("Canada, the US","加拿大，美国")]],
      points:[[tr("Travel wish","旅行愿望"),tr("One day, I hope to get to Africa through my own hard work and see the Great Migration!","希望未来通过自己的努力，能够去非洲看动物大迁移！")]], hobby:tr("travel","旅行") },
    { zone:"chicago", icon:"mail", color:"teal", label:tr("GUESTBOOK","留言板"), title:tr("Leave me a note","留句话再走吧"), guestbook:true },
  ],
};
