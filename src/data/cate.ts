

export interface SubCategory {
  sub_name: string;
  sub_id: number;
  sub_link: string;
  external_link: string;
  sub_cls: string;
}

export interface Category {
  cate_name: string;
  cate_id: number;
  cate_link: string;
  external_link: string;
  cate_weight: number;
  submenu: SubCategory[];
}



export const CATEGORIES: Category[] =

[
    {
        cate_name: "政治",
        cate_id: 121155,
        cate_link: "https://vip.udn.com/vip/cate/121155",
        external_link: "",
        cate_weight: 80,
        submenu: [
            {
                sub_name: "焦點話題",
                sub_id: 121160,
                sub_link: "https://vip.udn.com/vip/cate/121155/121160",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "獨家幕後",
                sub_id: 121940,
                sub_link: "https://vip.udn.com/vip/cate/121155/121940",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "今日精摘",
                sub_id: 122467,
                sub_link: "https://vip.udn.com/vip/cate/121155/122467",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "午間快報",
                sub_id: 122468,
                sub_link: "https://vip.udn.com/vip/cate/121155/122468",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "圖解新聞",
                sub_id: 122664,
                sub_link: "https://vip.udn.com/vip/cate/121155/122664",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "新聞時光機",
                sub_id: 122860,
                sub_link: "https://vip.udn.com/vip/cate/121155/122860",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "國際",
        cate_id: 121910,
        cate_link: "https://vip.udn.com/vip/cate/121910",
        external_link: "",
        cate_weight: 70,
        submenu: [
            {
                sub_name: "世界鏡頭",
                sub_id: 121937,
                sub_link: "https://vip.udn.com/vip/cate/121910/121937",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "美中台關係",
                sub_id: 122870,
                sub_link: "https://vip.udn.com/vip/cate/121910/122870",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "亞太局勢",
                sub_id: 122872,
                sub_link: "https://vip.udn.com/vip/cate/121910/122872",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "國際人物",
                sub_id: 122873,
                sub_link: "https://vip.udn.com/vip/cate/121910/122873",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "國際周報",
                sub_id: 122714,
                sub_link: "https://vip.udn.com/vip/cate/121910/122714",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "財經",
        cate_id: 121909,
        cate_link: "https://vip.udn.com/vip/cate/121909",
        external_link: "",
        cate_weight: 60,
        submenu: [
            {
                sub_name: "財經掃描",
                sub_id: 121938,
                sub_link: "https://vip.udn.com/vip/cate/121909/121938",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "全球財經",
                sub_id: 122861,
                sub_link: "https://vip.udn.com/vip/cate/121909/122861",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "半導體",
                sub_id: 122867,
                sub_link: "https://vip.udn.com/vip/cate/121909/122867",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "白話財經",
                sub_id: 122863,
                sub_link: "https://vip.udn.com/vip/cate/121909/122863",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "理財線上",
                sub_id: 122864,
                sub_link: "https://vip.udn.com/vip/cate/121909/122864",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "財經人物",
                sub_id: 124204,
                sub_link: "https://vip.udn.com/vip/cate/121909/124204",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "企業內幕",
                sub_id: 122868,
                sub_link: "https://vip.udn.com/vip/cate/121909/122868",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "財經周報",
                sub_id: 122869,
                sub_link: "https://vip.udn.com/vip/cate/121909/122869",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "教育",
        cate_id: 122862,
        cate_link: "https://vip.udn.com/vip/cate/122862",
        external_link: "",
        cate_weight: 50,
        submenu: [
            {
                sub_name: "教育現場",
                sub_id: 122865,
                sub_link: "https://vip.udn.com/vip/cate/122862/122865",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "高教視窗",
                sub_id: 122866,
                sub_link: "https://vip.udn.com/vip/cate/122862/122866",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "幼兒園地",
                sub_id: 122881,
                sub_link: "https://vip.udn.com/vip/cate/122862/122881",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "108課綱",
                sub_id: 122877,
                sub_link: "https://vip.udn.com/vip/cate/122862/122877",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "國際趨勢",
                sub_id: 122879,
                sub_link: "https://vip.udn.com/vip/cate/122862/122879",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "數字看教育",
                sub_id: 122882,
                sub_link: "https://vip.udn.com/vip/cate/122862/122882",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "生活",
        cate_id: 121911,
        cate_link: "https://vip.udn.com/vip/cate/121911",
        external_link: "",
        cate_weight: 48,
        submenu: [
            {
                sub_name: "生活萬象",
                sub_id: 121942,
                sub_link: "https://vip.udn.com/vip/cate/121911/121942",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "黑幫揭密",
                sub_id: 122876,
                sub_link: "https://vip.udn.com/vip/cate/121911/122876",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "法律快譯通",
                sub_id: 122610,
                sub_link: "https://vip.udn.com/vip/cate/121911/122610",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "地方脈動",
                sub_id: 122878,
                sub_link: "https://vip.udn.com/vip/cate/121911/122878",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "藝文",
                sub_id: 122880,
                sub_link: "https://vip.udn.com/vip/cate/121911/122880",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "聯合副刊",
                sub_id: 122883,
                sub_link: "https://vip.udn.com/vip/cate/121911/122883",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "兩岸",
        cate_id: 124443,
        cate_link: "https://vip.udn.com/vip/cate/124443",
        external_link: "",
        cate_weight: 45,
        submenu: [
            {
                sub_name: "兩岸要聞",
                sub_id: 124444,
                sub_link: "https://vip.udn.com/vip/cate/124443/124444",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "大陸財經",
                sub_id: 124445,
                sub_link: "https://vip.udn.com/vip/cate/124443/124445",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "特派見聞",
                sub_id: 124446,
                sub_link: "https://vip.udn.com/vip/cate/124443/124446",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "海峽眺望",
                sub_id: 124447,
                sub_link: "https://vip.udn.com/vip/cate/124443/124447",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "軍武",
        cate_id: 121915,
        cate_link: "https://vip.udn.com/vip/cate/121915",
        external_link: "",
        cate_weight: 40,
        submenu: [
            {
                sub_name: "軍情動態",
                sub_id: 122151,
                sub_link: "https://vip.udn.com/vip/cate/121915/122151",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "軍武科技",
                sub_id: 122874,
                sub_link: "https://vip.udn.com/vip/cate/121915/122874",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "歷史揭密",
                sub_id: 121943,
                sub_link: "https://vip.udn.com/vip/cate/121915/121943",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "寰宇韜略",
                sub_id: 122875,
                sub_link: "https://vip.udn.com/vip/cate/121915/122875",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "評論",
        cate_id: 122364,
        cate_link: "https://vip.udn.com/vip/cate/122364",
        external_link: "",
        cate_weight: 35,
        submenu: [
            {
                sub_name: "總編News開箱",
                sub_id: 122365,
                sub_link: "https://vip.udn.com/vip/cate/122364/122365",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "關鍵評析",
                sub_id: 122367,
                sub_link: "https://vip.udn.com/vip/cate/122364/122367",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "晚點評",
                sub_id: 122366,
                sub_link: "https://vip.udn.com/vip/cate/122364/122366",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "聽幕後",
        cate_id: 122044,
        cate_link: "https://vip.udn.com/vip/cate/122044",
        external_link: "",
        cate_weight: 28,
        submenu: [
            {
                sub_name: "郭崇倫會客室",
                sub_id: 122217,
                sub_link: "https://vip.udn.com/vip/cate/122044/122217",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "部隊鍋",
                sub_id: 122244,
                sub_link: "https://vip.udn.com/vip/cate/122044/122244",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "元氣醫聲",
                sub_id: 123573,
                sub_link: "https://vip.udn.com/vip/cate/122044/123573",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "白話財經",
                sub_id: 122242,
                sub_link: "https://vip.udn.com/vip/cate/122044/122242",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "讀饗時光",
                sub_id: 122379,
                sub_link: "https://vip.udn.com/vip/cate/122044/122379",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "遠方",
                sub_id: 122216,
                sub_link: "https://vip.udn.com/vip/cate/122044/122216",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "你給我記者",
                sub_id: 122045,
                sub_link: "https://vip.udn.com/vip/cate/122044/122045",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "特輯",
                sub_id: 122741,
                sub_link: "https://vip.udn.com/vip/cate/122044/122741",
                external_link: "",
                sub_cls: ""
            }
        ]
    },
    {
        cate_name: "專題",
        cate_id: 121912,
        cate_link: "https://vip.udn.com/vip/cate/121912",
        external_link: "",
        cate_weight: 22,
        submenu: [
            {
                sub_name: "圖片故事",
                sub_id: 122884,
                sub_link: "https://vip.udn.com/vip/cate/121912/122884",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "U故事",
                sub_id: 122885,
                sub_link: "https://vip.udn.com/vip/cate/121912/122885",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "數位專題",
                sub_id: 122607,
                sub_link: "https://vip.udn.com/vip/cate/121912/122607",
                external_link: "",
                sub_cls: ""
            },
            {
                sub_name: "特集",
                sub_id: 121945,
                sub_link: "https://vip.udn.com/vip/cate/121912/121945",
                external_link: "",
                sub_cls: ""
            }
        ]
    }
]