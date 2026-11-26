export type Trip = {
  slug: string;
  title: string;
  location: string;
  date: string;
  cover: string;
  heroImage?: string;
  timelineImage?: string;
  transitionImage?: string;
  photos: string[];
  summary: string;
  story: string;
};

const ossPhoto = (name: string) => `/photos/optimized/oss/${name}-1000.webp`;
const chongqingPhoto = (name: string) => `/photos/optimized/chongqing/${name}-1000.webp`;
const xichangPhoto = (name: string) => `/photos/optimized/xichang/${name}-1000.webp`;
const changsaPhoto = (name: string) => `/photos/optimized/changsa/${name}-1000.webp`;
const leshanPhoto = (name: string) => `/photos/optimized/leshan/${name}-1000.webp`;
const chongqingCutoutPhoto = "/photos/optimized/chongqing/DSC_4241-background-removed-900.webp";
const chongqingTransitionPhoto = "/photos/optimized/chongqing/chatgpt-transition-900.webp";
const xichangTimelinePhoto = "/photos/optimized/xichang/xichang-timeline-900.webp";
const xichangTransitionPhoto = "/photos/optimized/xichang/xichang-transition-900.webp";
const changsaTimelinePhoto = "/photos/optimized/changsa/DSC_6587-back-900.webp";
const changsaTransitionPhoto = "/photos/optimized/changsa/changsha-transition-900.webp";
const leshanTimelinePhoto = "/photos/optimized/leshan/leshan-timeline-900.webp";
const leshanTransitionPhoto = "/photos/optimized/leshan/leshan-transition-900.webp";

export const beihaiDiagonalPhotos = {
  bottomLeft: ossPhoto("IMG20231005065015"),
  topRight: ossPhoto("DSC_6402")
};

export const trips: Trip[] = [
  {
    slug: "beihai",
    title: "北海吹过的风",
    location: "北海",
    date: "2023.10",
    cover: ossPhoto("IMG20231003142712"),
    heroImage: ossPhoto("IMG_20231002_115401"),
    timelineImage: "/photos/optimized/couple-cutout-900.webp",
    transitionImage: "/photos/optimized/beihai/cartoon-we-900.webp",
    photos: [
      ossPhoto("IMG20231003142712"),
      "/photos/beihai/ship_move.mp4",
      ossPhoto("DSC_7477"),
      ossPhoto("IMG20231003135752"),
      ossPhoto("DSC_6731"),
      ossPhoto("DSC_6650"),
      ossPhoto("IMG_20231002_115401"),
      ossPhoto("IMG20231003142853"),
      ossPhoto("IMG20231001151051"),
      "/photos/beihai/airbus_fly.mp4",
      beihaiDiagonalPhotos.bottomLeft,
      ossPhoto("DSC_6616"),
      ossPhoto("IMG_20231004_195841"),
      ossPhoto("IMG_20231004_204824"),
      ossPhoto("DSC_6917"),
      ossPhoto("DSC_6902"),
      beihaiDiagonalPhotos.topRight,
      ossPhoto("DSC_6756"),
      ossPhoto("DSC_7485"),
      ossPhoto("IMG_20231004_111919"),
      ossPhoto("IMG20231006111346"),
      ossPhoto("IMG20231003131905")
    ],
    summary: "海边的风很亮，我们把这一刻留在了镜头里。",
    story:
      "这张合照像一枚被海风吹亮的书签，夹在我们一起去北海的那一页。后来再看见它，还是会想起阳光、海边、还有那天并肩站在一起的心情。"
  },
  {
    slug: "chongqing",
    title: "山城夜色里的我们",
    location: "重庆",
    date: "2024.05",
    cover: chongqingPhoto("DSC_5805"),
    heroImage: chongqingPhoto("DSC_5805"),
    timelineImage: chongqingCutoutPhoto,
    transitionImage: chongqingTransitionPhoto,
    photos: [
      chongqingPhoto("DSC_4199"),
      chongqingPhoto("DSC_4241"),
      chongqingPhoto("DSC_4303"),
      chongqingPhoto("DSC_4420"),
      chongqingPhoto("DSC_4948"),
      chongqingPhoto("DSC_5805"),
      chongqingPhoto("DSC_5900"),
      chongqingPhoto("DSC_5954"),
      chongqingPhoto("DSC_6313"),
      chongqingPhoto("DSC_6317"),
      chongqingPhoto("DSC_6369"),
      chongqingPhoto("DSC_7325"),
      chongqingPhoto("DSC_7328"),
      chongqingPhoto("DSC_7331")
    ],
    summary: "把拍立得、江风和山城的灯，装进五月的夜里。",
    story:
      "重庆像一座会慢慢亮起来的城市。白天的路有坡度，夜晚的灯有层次，我们在热闹的街边走走停停，把合照摊在桌上看了又看。那些小小的拍立得像一串温柔的坐标，提醒我们那几天真的一起经过了雾气、江风、楼梯和晚风，也把彼此留在了这座山城的光里。"
  },
  {
    slug: "xichang",
    title: "西昌夜色里的楼阁",
    location: "西昌",
    date: "2024.06",
    cover: xichangPhoto("DSC_0843"),
    heroImage: xichangPhoto("DSC_0843"),
    timelineImage: xichangTimelinePhoto,
    transitionImage: xichangTransitionPhoto,
    photos: [
      xichangPhoto("DSC_0635"),
      xichangPhoto("DSC_0642"),
      xichangPhoto("DSC_0843"),
      xichangPhoto("DSC_1026"),
      xichangPhoto("DSC_3858"),
      xichangPhoto("DSC_3892"),
      xichangPhoto("DSC_4047"),
      xichangPhoto("DSC_4127"),
      xichangPhoto("IMG_5786"),
      xichangPhoto("IMG_5793"),
      xichangPhoto("IMG_5798"),
      xichangPhoto("IMG_5802"),
      xichangPhoto("IMG_5824")
    ],
    summary: "把夜色、楼阁和晚风，留在六月的西昌。",
    story:
      "西昌的夜有一种很安静的亮。灯光沿着屋檐一层层铺开，古城的轮廓在天色里慢慢清晰，我们就在这样的光里停下来拍照。那些照片像把六月的晚风收进相册，翻开时还能想起楼阁、街巷和那天一起看见的暖色夜景。"
  },
  {
    slug: "changsha",
    title: "长沙夏天的甜梦",
    location: "长沙",
    date: "2024.07",
    cover: changsaPhoto("DSC_6587"),
    heroImage: changsaPhoto("DSC_6587"),
    timelineImage: changsaTimelinePhoto,
    transitionImage: changsaTransitionPhoto,
    photos: [
      changsaPhoto("DSC_5756"),
      "/photos/optimized/changsa/DSC_5896-3-1000.webp",
      changsaPhoto("DSC_6524"),
      changsaPhoto("DSC_6551"),
      changsaPhoto("DSC_6575"),
      changsaPhoto("DSC_6587"),
      changsaPhoto("DSC_6733"),
      changsaPhoto("DSC_6789"),
      changsaPhoto("DSC_6842"),
      changsaPhoto("DSC_7033"),
      changsaPhoto("DSC_7254"),
      changsaPhoto("DSC_7278"),
      "/photos/optimized/changsa/weixin-20240718175559-1000.webp",
      "/photos/optimized/changsa/weixin-20240718175934-1000.webp",
      "/photos/optimized/changsa/weixin-20240718180110-1000.webp",
      "/photos/optimized/changsa/wechat-20240725111731-1000.webp",
      "/photos/optimized/changsa/wechat-20240725111742-1000.webp"
    ],
    summary: "把夏天、甜味和可爱的瞬间，都装进长沙的热风里。",
    story:
      "长沙的夏天很热，也很亮。我们在街头、展馆和灯光里走走停停，手里的相机一张张记下那些可爱的表情、柔软的颜色和忽然靠近的瞬间。后来再翻到这一站，最先想起的不是赶路，而是那种被夏天包住的轻快心情。"
  },
  {
    slug: "leshan",
    title: "山水之间的乐山",
    location: "乐山",
    date: "2025.05",
    cover: leshanPhoto("DSC_0996"),
    heroImage: leshanPhoto("DSC_0996"),
    timelineImage: leshanTimelinePhoto,
    transitionImage: leshanTransitionPhoto,
    photos: [
      leshanPhoto("DSC_0182"),
      leshanPhoto("DSC_0737"),
      leshanPhoto("DSC_0742"),
      leshanPhoto("DSC_0938"),
      leshanPhoto("DSC_0979"),
      leshanPhoto("DSC_0990"),
      leshanPhoto("DSC_0993"),
      leshanPhoto("DSC_0996")
    ],
    summary: "把青山、湖水和五月的风，留在乐山这一程。",
    story:
      "五月的乐山满眼都是清亮的绿色。我们沿着山水慢慢走，把路上的风景和彼此的身影一起收进相机。后来再翻到这些照片，仍能想起湖面的光、远处的山，还有那段并肩看风景的安静时光。"
  }
];
