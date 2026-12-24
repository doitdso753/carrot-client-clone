import type { CommunityDetailData } from '@/types/community';
import { getUserProfile } from './user-profiles.ts';

export const COMMUNITY_ITEMS: readonly CommunityDetailData[] = [
  {
    authorProfile: getUserProfile(301),
    id: 1,
    title: '우리 동네에 새로 생긴 산책로를 소개해요',
    content: '날씨 좋은 날 가볍게 걷기 좋고 저녁 풍경도 정말 예뻐요.',
    categoryCode: 'scenery',
    categoryText: '동네풍경',
    location: '서울 강남구 역삼동',
    tags: '산책,야경,동네풍경',
    createdAt: '2026-08-21T14:00:00+09:00',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/community-walk/320/320',
    comments: [
      {
        content: '입구에서 끝까지 천천히 걸으면 몇 분쯤 걸리나요?',
        createdAt: '2026-08-21T14:15:00+09:00',
        id: 101,
        likeCount: 1,
        location: '서울 강남구 역삼동',
        nickname: '저녁한바퀴',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-101/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '중간에 사진도 찍고 벤치에 잠깐 앉았는데 편도로 25분쯤 걸렸어요.',
            createdAt: '2026-08-21T14:33:00+09:00',
            id: 102,
            likeCount: 3,
            location: '서울 강남구 역삼동',
            nickname: '산책하는토끼',
            profileImageUrl: 'https://picsum.photos/seed/user-301/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '어제 해 질 때 갔더니 나무 사이로 주황빛이 들어와서 예쁘더라고요.',
        createdAt: '2026-08-21T14:54:00+09:00',
        id: 103,
        likeCount: 0,
        location: '서울 강남구 역삼동',
        nickname: '역삼새댁',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-103/72/72',
        replyCount: 0,
      },
      {
        content: '유모차 끌고 가려면 계단 없는 쪽 입구가 어디일까요?',
        createdAt: '2026-08-21T15:05:00+09:00',
        id: 104,
        likeCount: 2,
        location: '서울 강남구 역삼동',
        nickname: '초록신발',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-104/72/72',
        replyCount: 0,
      },
      {
        content:
          '저는 큰길 쪽 경사로로 들어갔어요. 중간에 쉬어 갈 벤치도 두 군데 있었어요.',
        createdAt: '2026-08-21T15:19:00+09:00',
        id: 105,
        likeCount: 4,
        location: '서울 강남구 역삼동',
        nickname: '느린걸음',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-105/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(302),
    id: 2,
    title: '주말에 열리는 동네 플리마켓 같이 가실 분',
    content: '이번 주 토요일 오전부터 공원 앞 광장에서 열린다고 합니다.',
    categoryCode: 'event',
    categoryText: '동네행사',
    location: '서울 서초구 서초동',
    tags: '플리마켓,주말행사,이웃모임',
    createdAt: '2026-08-21T13:00:00+09:00',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/community-market/320/320',
    comments: [
      {
        content: '저도 갈래요! 아침 일찍 가서 빈티지 그릇부터 보고 싶어요.',
        createdAt: '2026-08-21T13:11:00+09:00',
        id: 201,
        likeCount: 1,
        location: '서울 서초구 서초동',
        nickname: '소품수집가',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-201/72/72',
        replyCount: 1,
        replies: [
          {
            content: '좋아요. 토요일 열 시에 광장 입구 분수 앞에서 만날까요?',
            createdAt: '2026-08-21T13:25:00+09:00',
            id: 202,
            likeCount: 3,
            location: '서울 서초구 서초동',
            nickname: '서초마켓러버',
            profileImageUrl: 'https://picsum.photos/seed/user-302/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '지난번에 책이랑 화분을 샀는데 들고 오기 힘들었어요. 장바구니 추천해요.',
        createdAt: '2026-08-21T13:42:00+09:00',
        id: 203,
        likeCount: 0,
        location: '서울 서초구 서초동',
        nickname: '주말한정',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-203/72/72',
        replyCount: 0,
      },
      {
        content: '저는 열한 시쯤 도착할 것 같은데 중간에 합류해도 될까요?',
        createdAt: '2026-08-21T14:02:00+09:00',
        id: 204,
        likeCount: 2,
        location: '서울 서초구 서초동',
        nickname: '서초산책',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-204/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '그때쯤 간식 부스 쪽에 있을 것 같아요. 도착하시면 채팅 주세요!',
            createdAt: '2026-08-21T14:25:00+09:00',
            id: 205,
            likeCount: 4,
            location: '서울 서초구 서초동',
            nickname: '서초마켓러버',
            profileImageUrl: 'https://picsum.photos/seed/user-302/96/96',
            replyCount: 0,
          },
        ],
      },
    ],
  },
  {
    authorProfile: getUserProfile(303),
    id: 3,
    title: '근처에서 발견한 분위기 좋은 카페',
    content: '조용해서 책 읽거나 작업하기 좋았어요. 디저트도 맛있습니다.',
    categoryCode: 'restaurant',
    categoryText: '맛집',
    location: '인천 연수구 송도동',
    tags: '카페,디저트,작업공간',
    createdAt: '2026-08-21T12:00:00+09:00',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/community-cafe/320/320',
    comments: [
      {
        content:
          '노트북 충전할 수 있는 자리도 있나요? 창가 쪽이 좋아 보이네요.',
        createdAt: '2026-08-21T12:07:00+09:00',
        id: 301,
        likeCount: 1,
        location: '인천 연수구 송도동',
        nickname: '오후두시',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-301/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '제가 앉은 창가에는 없었고 안쪽 긴 테이블 밑에는 콘센트가 있었어요.',
            createdAt: '2026-08-21T12:17:00+09:00',
            id: 302,
            likeCount: 3,
            location: '인천 연수구 송도동',
            nickname: '커피한잔',
            profileImageUrl: 'https://picsum.photos/seed/user-303/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저도 여기서 소설 한 권 다 읽었어요. 배경 음악이 작아서 좋더라고요.',
        createdAt: '2026-08-21T12:30:00+09:00',
        id: 303,
        likeCount: 0,
        location: '인천 연수구 송도동',
        nickname: '책갈피',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-303/72/72',
        replyCount: 0,
      },
      {
        content: '디저트는 어떤 걸 드셨어요?',
        createdAt: '2026-08-21T12:46:00+09:00',
        id: 304,
        likeCount: 2,
        location: '인천 연수구 송도동',
        nickname: '송도빵순이',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-304/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '레몬 타르트요! 크림이 많이 달지 않아서 따뜻한 라테랑 잘 어울렸어요.',
            createdAt: '2026-08-21T13:05:00+09:00',
            id: 305,
            likeCount: 4,
            location: '인천 연수구 송도동',
            nickname: '커피한잔',
            profileImageUrl: 'https://picsum.photos/seed/user-303/96/96',
            replyCount: 0,
          },
        ],
      },
    ],
  },
  {
    authorProfile: getUserProfile(304),
    id: 4,
    title: '잃어버린 강아지를 찾고 있습니다',
    content: '갈색 목줄을 하고 있는 흰색 소형견입니다. 제보 부탁드려요.',
    categoryCode: 'lost',
    categoryText: '분실/실종',
    location: '서울 관악구 신림동',
    tags: '강아지,실종동물,제보',
    createdAt: '2026-08-21T10:00:00+09:00',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/community-dog/320/320',
    comments: [
      {
        content:
          '마지막으로 보신 시간과 장소를 알 수 있을까요? 지금 산책 나가려고요.',
        createdAt: '2026-08-21T10:16:00+09:00',
        id: 401,
        likeCount: 1,
        location: '서울 관악구 신림동',
        nickname: '도림천산책',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-401/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '오늘 아침 아홉 시쯤 신림역에서 도림천으로 내려가는 길에서 놓쳤어요.',
            createdAt: '2026-08-21T10:35:00+09:00',
            id: 402,
            likeCount: 3,
            location: '서울 관악구 신림동',
            nickname: '흰둥이를찾아요',
            profileImageUrl: 'https://picsum.photos/seed/user-304/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '갈색 목줄에 이름표도 달려 있나요? 비슷한 아이를 보면 사진 찍어 보낼게요.',
        createdAt: '2026-08-21T10:44:00+09:00',
        id: 403,
        likeCount: 0,
        location: '서울 관악구 신림동',
        nickname: '별이네',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-403/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '작은 파란색 이름표가 달려 있어요. 발견하신 위치도 같이 부탁드려요.',
            createdAt: '2026-08-21T10:56:00+09:00',
            id: 404,
            likeCount: 2,
            location: '서울 관악구 신림동',
            nickname: '흰둥이를찾아요',
            profileImageUrl: 'https://picsum.photos/seed/user-304/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저는 시장 쪽 골목을 돌아볼게요. 빨리 가족 품으로 돌아오면 좋겠습니다.',
        createdAt: '2026-08-21T11:11:00+09:00',
        id: 405,
        likeCount: 4,
        location: '서울 관악구 신림동',
        nickname: '골목지기',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-405/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(305),
    id: 5,
    title: '퇴근 후 함께 러닝하실 동네 친구 구해요',
    content: '평일 저녁 8시쯤 천천히 5km 정도 달리는 모임입니다.',
    categoryCode: 'exercise',
    categoryText: '운동',
    location: '서울 강남구 청담동',
    tags: '러닝,운동모임,동네친구',
    createdAt: '2026-08-21T08:00:00+09:00',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/community-running/320/320',
    comments: [
      {
        content: '아직 3km밖에 못 뛰는데 중간에 걸어도 괜찮을까요?',
        createdAt: '2026-08-21T08:12:00+09:00',
        id: 501,
        likeCount: 1,
        location: '서울 강남구 청담동',
        nickname: '첫러닝',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-501/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '물론이죠. 반환점에서 잠깐 쉬고 돌아올 때는 걷는 분들도 있어요.',
            createdAt: '2026-08-21T08:27:00+09:00',
            id: 502,
            likeCount: 3,
            location: '서울 강남구 청담동',
            nickname: '저녁러너',
            profileImageUrl: 'https://picsum.photos/seed/user-305/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '화요일이랑 목요일에는 여덟 시 맞출 수 있어요. 어디서 모이세요?',
        createdAt: '2026-08-21T08:45:00+09:00',
        id: 503,
        likeCount: 0,
        location: '서울 강남구 청담동',
        nickname: '청담직장인',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-503/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '청담나들목 한강 쪽 출구에서 만나요. 목요일에 오실 수 있으면 채팅 주세요.',
            createdAt: '2026-08-21T09:06:00+09:00',
            id: 504,
            likeCount: 2,
            location: '서울 강남구 청담동',
            nickname: '저녁러너',
            profileImageUrl: 'https://picsum.photos/seed/user-305/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '혼자 뛰면 자꾸 빨라져서 힘들었는데 같이 속도 맞춰서 뛰고 싶네요.',
        createdAt: '2026-08-21T09:30:00+09:00',
        id: 505,
        likeCount: 4,
        location: '서울 강남구 청담동',
        nickname: '달빛페이스',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-505/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(306),
    id: 6,
    title: '아이와 함께 가기 좋은 동네 도서관',
    content: '유아 열람실이 넓고 주말 프로그램도 다양하게 운영하네요.',
    categoryCode: 'parenting',
    categoryText: '임신/육아',
    location: '경기 남양주시 다산동',
    tags: '도서관,아이와함께,주말프로그램',
    createdAt: '2026-08-20T15:00:00+09:00',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/community-library/320/320',
    comments: [
      {
        content:
          '유아 열람실은 신발 벗고 들어가는 곳인가요? 이제 막 걷는 아이랑 가려고요.',
        createdAt: '2026-08-20T15:08:00+09:00',
        id: 601,
        likeCount: 1,
        location: '경기 남양주시 다산동',
        nickname: '그림책엄마',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-601/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '네, 입구에 신발장이 있고 안쪽에는 낮은 책장이랑 매트가 있어요.',
            createdAt: '2026-08-20T15:19:00+09:00',
            id: 602,
            likeCount: 3,
            location: '경기 남양주시 다산동',
            nickname: '책읽는가족',
            profileImageUrl: 'https://picsum.photos/seed/user-306/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '토요일에 그림책 읽어 주는 시간에 다녀왔어요. 아이가 집에서도 그 책을 또 찾네요.',
        createdAt: '2026-08-20T15:33:00+09:00',
        id: 603,
        likeCount: 0,
        location: '경기 남양주시 다산동',
        nickname: '다산아빠',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-603/72/72',
        replyCount: 0,
      },
      {
        content: '주말 만들기 수업은 현장에서도 신청할 수 있나요?',
        createdAt: '2026-08-20T15:50:00+09:00',
        id: 604,
        likeCount: 2,
        location: '경기 남양주시 다산동',
        nickname: '종이접기',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-604/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '제가 갔을 때는 예약이 다 차서 대기 명단에 이름을 적었어요. 미리 신청하시는 게 좋겠어요.',
            createdAt: '2026-08-20T16:10:00+09:00',
            id: 605,
            likeCount: 4,
            location: '경기 남양주시 다산동',
            nickname: '책읽는가족',
            profileImageUrl: 'https://picsum.photos/seed/user-306/96/96',
            replyCount: 0,
          },
        ],
      },
    ],
  },
  {
    authorProfile: getUserProfile(307),
    id: 7,
    title: '신당동 떡볶이 골목 새로 생긴 가게 다녀왔어요',
    content: '맵기 조절이 가능하고 튀김도 바삭해서 이웃분들께 추천합니다.',
    categoryCode: 'restaurant',
    categoryText: '맛집',
    location: '서울 중구 신당동',
    tags: '신당동,떡볶이,맛집추천',
    createdAt: '2026-08-28T19:20:00+09:00',
    likeCount: 18,
    commentCount: 7,
    viewCount: 132,
    imageUrl: 'https://picsum.photos/seed/sindang-community-food/320/320',
    comments: [
      {
        content: '쌀떡이랑 밀떡 중에 어떤 걸 쓰나요?',
        createdAt: '2026-08-28T19:37:00+09:00',
        id: 701,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '밀떡파',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-701/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '기본은 밀떡이었어요. 양념이 잘 배어서 저는 따로 사리 추가 안 해도 맛있더라고요.',
            createdAt: '2026-08-28T19:44:00+09:00',
            id: 702,
            likeCount: 3,
            location: '서울 중구 신당동',
            nickname: '신당맛객',
            profileImageUrl: 'https://picsum.photos/seed/user-307/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content: '매운 걸 잘 못 먹으면 순한 맛도 좀 매울까요?',
        createdAt: '2026-08-28T19:54:00+09:00',
        id: 703,
        likeCount: 0,
        location: '서울 중구 신당동',
        nickname: '신당초보',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-703/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '같이 간 친구가 매운 걸 못 먹는데 순한 맛에 치즈 추가해서 잘 먹었어요.',
            createdAt: '2026-08-28T20:07:00+09:00',
            id: 704,
            likeCount: 2,
            location: '서울 중구 신당동',
            nickname: '신당맛객',
            profileImageUrl: 'https://picsum.photos/seed/user-307/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '김말이가 주문하고 바로 튀겨 나와서 좋았어요. 소스는 따로 달라고 했습니다.',
        createdAt: '2026-08-28T20:23:00+09:00',
        id: 705,
        likeCount: 4,
        location: '서울 중구 신당동',
        nickname: '바삭소리',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-705/72/72',
        replyCount: 0,
      },
      {
        content: '둘이 가면 떡볶이 2인분에 모둠튀김까지 괜찮을까요?',
        createdAt: '2026-08-28T20:42:00+09:00',
        id: 706,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '라면사리',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-706/72/72',
        replyCount: 0,
      },
      {
        content: '저희는 그렇게 먹고 볶음밥 하나 나눠 먹으니 딱 맞았어요.',
        createdAt: '2026-08-28T21:04:00+09:00',
        id: 707,
        likeCount: 3,
        location: '서울 중구 신당동',
        nickname: '골목단골',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-707/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(308),
    id: 8,
    title: '저녁에 걷기 좋은 신당동 산책 코스',
    content: '성곽길 쪽으로 이어지는 길이 조용하고 야경도 예뻐요.',
    categoryCode: 'scenery',
    categoryText: '동네풍경',
    location: '서울 중구 신당동',
    tags: '산책,야경,성곽길',
    createdAt: '2026-08-28T17:40:00+09:00',
    likeCount: 24,
    commentCount: 5,
    viewCount: 205,
    imageUrl: 'https://picsum.photos/seed/sindang-community-walk/320/320',
    comments: [
      {
        content: '성곽이랑 불 켜진 건물이 같이 보이는 지점은 어디쯤인가요?',
        createdAt: '2026-08-28T17:53:00+09:00',
        id: 801,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '노을사진관',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-801/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '성곽 따라 올라가다 벤치 있는 곳에서 뒤돌아보면 잘 보여요. 해 진 직후가 제일 예뻤어요.',
            createdAt: '2026-08-28T18:09:00+09:00',
            id: 802,
            likeCount: 3,
            location: '서울 중구 신당동',
            nickname: '남산산책러',
            profileImageUrl: 'https://picsum.photos/seed/user-308/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '신당역에서 출발하면 돌아오는 길까지 한 시간 정도 잡으면 될까요?',
        createdAt: '2026-08-28T18:28:00+09:00',
        id: 803,
        likeCount: 0,
        location: '서울 중구 신당동',
        nickname: '가벼운발걸음',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-803/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '저는 쉬는 시간까지 50분쯤 걸렸어요. 오르막에서 천천히 걸었습니다.',
            createdAt: '2026-08-28T18:50:00+09:00',
            id: 804,
            likeCount: 2,
            location: '서울 중구 신당동',
            nickname: '남산산책러',
            profileImageUrl: 'https://picsum.photos/seed/user-308/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '어제 이 글 보고 걸어 봤는데 큰길 소리가 잦아드는 구간이 특히 좋았어요.',
        createdAt: '2026-08-28T19:15:00+09:00',
        id: 805,
        likeCount: 4,
        location: '서울 중구 신당동',
        nickname: '동네야경',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-805/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(309),
    id: 9,
    title: '아이와 갈 만한 주말 체험 프로그램 있을까요?',
    content: '초등학생이 참여할 수 있는 미술이나 요리 프로그램을 찾고 있어요.',
    categoryCode: 'parenting',
    categoryText: '임신/육아',
    location: '서울 중구 신당동',
    tags: '주말체험,아이와함께,정보공유',
    createdAt: '2026-08-28T14:10:00+09:00',
    likeCount: 9,
    commentCount: 12,
    viewCount: 98,
    comments: [
      {
        content:
          '저희 아이는 동네 도예공방에서 작은 접시 만들고 왔어요. 흙에 잎사귀 무늬 찍는 걸 좋아했어요.',
        createdAt: '2026-08-28T14:19:00+09:00',
        id: 901,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '색연필통',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-901/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '초등학교 2학년도 혼자 만들 수 있을까요? 부모가 같이 들어가야 하는지 궁금해요.',
            createdAt: '2026-08-28T14:31:00+09:00',
            id: 902,
            likeCount: 3,
            location: '서울 중구 신당동',
            nickname: '튼튼이엄마',
            profileImageUrl: 'https://picsum.photos/seed/user-309/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저희도 2학년인데 처음에 선생님이 시범 보여 주시고 아이가 직접 했어요. 보호자는 옆에서 사진만 찍었네요.',
        createdAt: '2026-08-28T14:46:00+09:00',
        id: 903,
        likeCount: 0,
        location: '서울 중구 신당동',
        nickname: '주말공방',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-903/72/72',
        replyCount: 0,
      },
      {
        content:
          '요리 좋아하면 쿠키 꾸미기 수업도 추천해요. 구운 쿠키를 포장해서 가져오더라고요.',
        createdAt: '2026-08-28T15:04:00+09:00',
        id: 904,
        likeCount: 2,
        location: '서울 중구 신당동',
        nickname: '반죽놀이',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-904/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '직접 만든 걸 가족이랑 나눠 먹으면 좋아하겠어요. 수업 시간은 얼마나 걸렸나요?',
            createdAt: '2026-08-28T15:25:00+09:00',
            id: 905,
            likeCount: 4,
            location: '서울 중구 신당동',
            nickname: '튼튼이엄마',
            profileImageUrl: 'https://picsum.photos/seed/user-309/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '제가 갔던 수업은 반죽부터 굽고 식히는 시간까지 한 시간 반쯤 걸렸어요.',
        createdAt: '2026-08-28T15:49:00+09:00',
        id: 906,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '오븐장갑',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-906/72/72',
        replyCount: 0,
      },
      {
        content:
          '도서관 주말 행사에 그림책 읽고 책 표지 그리는 시간이 있었어요. 재료도 준비해 주셨어요.',
        createdAt: '2026-08-28T16:16:00+09:00',
        id: 907,
        likeCount: 3,
        location: '서울 중구 신당동',
        nickname: '다산동친구',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-907/72/72',
        replyCount: 0,
      },
      {
        content:
          '물감 쓰는 날에는 편한 옷 입혀 보내세요. 앞치마를 해도 소매에는 묻더라고요.',
        createdAt: '2026-08-28T16:46:00+09:00',
        id: 908,
        likeCount: 0,
        location: '서울 중구 신당동',
        nickname: '채색중',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-908/72/72',
        replyCount: 0,
      },
      {
        content:
          '아이가 오래 앉아 있기 힘들어하면 한 시간짜리 판화 찍기도 괜찮아요.',
        createdAt: '2026-08-28T17:19:00+09:00',
        id: 909,
        likeCount: 2,
        location: '서울 중구 신당동',
        nickname: '꼬마화가네',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-909/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '여러 번 찍어서 친구들한테 카드로 줄 수도 있겠네요. 판화도 찾아볼게요!',
            createdAt: '2026-08-28T17:42:00+09:00',
            id: 910,
            likeCount: 4,
            location: '서울 중구 신당동',
            nickname: '튼튼이엄마',
            profileImageUrl: 'https://picsum.photos/seed/user-309/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '형제랑 같이 가실 거면 학년별로 반이 나뉘는지 먼저 물어보세요. 저희는 시간대가 달랐어요.',
        createdAt: '2026-08-28T18:08:00+09:00',
        id: 911,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '토요일아침',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-911/72/72',
        replyCount: 0,
      },
      {
        content:
          '주민센터 프로그램은 접수 첫날에 마감되는 것도 있어요. 다음 달 일정 올라오면 여기에도 남길게요.',
        createdAt: '2026-08-28T18:37:00+09:00',
        id: 912,
        likeCount: 3,
        location: '서울 중구 신당동',
        nickname: '동네달력',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-912/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(310),
    id: 10,
    title: '평일 아침 가볍게 같이 달리실 분',
    content: '충무아트센터 앞에서 만나 30분 정도 천천히 달리려고 합니다.',
    categoryCode: 'exercise',
    categoryText: '운동',
    location: '서울 중구 신당동',
    tags: '아침러닝,운동,동네친구',
    createdAt: '2026-08-28T09:00:00+09:00',
    likeCount: 11,
    commentCount: 8,
    viewCount: 76,
    imageUrl: 'https://picsum.photos/seed/sindang-community-running/320/320',
    comments: [
      {
        content: '몇 시에 출발하시나요? 일곱 시 반까지는 집에 돌아가야 해서요.',
        createdAt: '2026-08-28T09:05:00+09:00',
        id: 1001,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '아침잠깨기',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1001/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '여섯 시 반에 충무아트센터 정문 앞에서 출발하면 어떨까요? 일곱 시쯤 같은 곳에서 마쳐요.',
            createdAt: '2026-08-28T09:13:00+09:00',
            id: 1002,
            likeCount: 3,
            location: '서울 중구 신당동',
            nickname: '신당러너',
            profileImageUrl: 'https://picsum.photos/seed/user-310/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content: '월수금 참여하고 싶어요. 첫날은 언제인가요?',
        createdAt: '2026-08-28T09:24:00+09:00',
        id: 1003,
        likeCount: 0,
        location: '서울 중구 신당동',
        nickname: '월수금러너',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1003/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '다음 주 월요일부터 시작할게요. 비가 오면 출발 전에 댓글 남기겠습니다.',
            createdAt: '2026-08-28T09:38:00+09:00',
            id: 1004,
            likeCount: 2,
            location: '서울 중구 신당동',
            nickname: '신당러너',
            profileImageUrl: 'https://picsum.photos/seed/user-310/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content: '저는 1km에 7분 반 정도 걸려요. 비슷한 분 계시면 같이 뛰어요.',
        createdAt: '2026-08-28T09:55:00+09:00',
        id: 1005,
        likeCount: 4,
        location: '서울 중구 신당동',
        nickname: '천천히달려요',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1005/72/72',
        replyCount: 0,
      },
      {
        content: '저도 그 정도예요. 첫 바퀴는 같이 천천히 몸 풀면서 가요.',
        createdAt: '2026-08-28T10:15:00+09:00',
        id: 1006,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '아침공기',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1006/72/72',
        replyCount: 0,
      },
      {
        content: '코스는 청계천 쪽으로 갔다가 돌아오나요?',
        createdAt: '2026-08-28T10:38:00+09:00',
        id: 1007,
        likeCount: 3,
        location: '서울 중구 신당동',
        nickname: '청계천따라',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1007/72/72',
        replyCount: 1,
        replies: [
          {
            content: '네, 거리보다는 시간 기준으로 15분 달리고 돌아오려고요.',
            createdAt: '2026-08-28T11:04:00+09:00',
            id: 1008,
            likeCount: 0,
            location: '서울 중구 신당동',
            nickname: '신당러너',
            profileImageUrl: 'https://picsum.photos/seed/user-310/96/96',
            replyCount: 0,
          },
        ],
      },
    ],
  },
  {
    authorProfile: getUserProfile(311),
    id: 11,
    title: '신당역 근처에서 카드지갑을 주웠어요',
    content: '검은색 카드지갑입니다. 본인 확인 후 돌려드릴게요.',
    categoryCode: 'lost',
    categoryText: '분실/실종',
    location: '서울 중구 신당동',
    tags: '분실물,카드지갑,신당역',
    createdAt: '2026-08-27T21:30:00+09:00',
    likeCount: 15,
    commentCount: 4,
    viewCount: 143,
    comments: [
      {
        content:
          '저녁에 신당역에서 검은색 지갑을 잃어버렸어요. 지갑 안쪽 특징을 채팅으로 보내도 될까요?',
        createdAt: '2026-08-27T21:44:00+09:00',
        id: 1101,
        likeCount: 1,
        location: '서울 중구 신당동',
        nickname: '퇴근길',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1101/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '네. 카드 번호나 이름은 보내지 마시고 지갑 안쪽 색과 무늬만 알려주세요.',
            createdAt: '2026-08-27T22:01:00+09:00',
            id: 1102,
            likeCount: 3,
            location: '서울 중구 신당동',
            nickname: '주인찾아요',
            profileImageUrl: 'https://picsum.photos/seed/user-311/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '분실 글 올린 이웃분께 이 게시글 링크 전달했어요. 꼭 찾으셨으면 좋겠네요.',
        createdAt: '2026-08-27T22:21:00+09:00',
        id: 1103,
        likeCount: 0,
        location: '서울 중구 신당동',
        nickname: '신당사거리',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-1103/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '연결해 주셔서 고맙습니다. 연락 주신 분과 습득 장소도 확인해 볼게요.',
            createdAt: '2026-08-27T22:44:00+09:00',
            id: 1104,
            likeCount: 2,
            location: '서울 중구 신당동',
            nickname: '주인찾아요',
            profileImageUrl: 'https://picsum.photos/seed/user-311/96/96',
            replyCount: 0,
          },
        ],
      },
    ],
  },
];

export const POPULAR_COMMUNITY_ITEMS: readonly CommunityDetailData[] = [
  {
    authorProfile: getUserProfile(312),
    id: 101,
    title: '동물',
    content: '동네에서 만난 귀여운 동물 이야기를 나눠요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-14T15:00:00+09:00',
    location: '인천 미추홀구 용현1,4동',
    tags: '동물,취미,이웃이야기',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-animal/240/240',
    comments: [
      {
        content:
          '사진 속 친구가 고개를 살짝 기울인 게 꼭 카메라를 의식한 것 같아요.',
        createdAt: '2026-08-14T15:05:00+09:00',
        id: 10101,
        likeCount: 1,
        location: '인천 미추홀구 용현1,4동',
        nickname: '용현냥이',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10101/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '저도 그 순간이 귀여워서 얼른 찍었어요. 바로 다음 장에는 뒷모습만 남았네요.',
            createdAt: '2026-08-14T15:13:00+09:00',
            id: 10102,
            likeCount: 3,
            location: '인천 미추홀구 용현1,4동',
            nickname: '동물친구',
            profileImageUrl: 'https://picsum.photos/seed/user-312/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저희 집 앞 담장에도 매일 같은 시간에 낮잠 자는 고양이가 있어요.',
        createdAt: '2026-08-14T15:24:00+09:00',
        id: 10103,
        likeCount: 0,
        location: '인천 미추홀구 용현1,4동',
        nickname: '해질녘',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10103/72/72',
        replyCount: 0,
      },
      {
        content:
          '아침에 공원에서 청설모가 도토리 숨기는 걸 봤어요. 한참 구경했네요.',
        createdAt: '2026-08-14T15:38:00+09:00',
        id: 10104,
        likeCount: 2,
        location: '인천 미추홀구 용현1,4동',
        nickname: '동네관찰자',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10104/72/72',
        replyCount: 0,
      },
      {
        content: '다음엔 저도 산책길에서 만난 동물 사진 모아서 올려볼게요.',
        createdAt: '2026-08-14T15:55:00+09:00',
        id: 10105,
        likeCount: 4,
        location: '인천 미추홀구 용현1,4동',
        nickname: '작은발자국',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10105/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(313),
    id: 102,
    title: '**강아지 봉구 찾습니다**',
    content: '산책 중 사라진 봉구를 보신 분은 제보 부탁드려요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-16T15:00:00+09:00',
    location: '경기 고양시 일산동구 고봉동',
    tags: '강아지,실종동물,봉구',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-dog/240/240',
    comments: [
      {
        content:
          '봉구가 마지막으로 간 방향이 어디인가요? 산책로 입구에 있어요.',
        createdAt: '2026-08-16T15:14:00+09:00',
        id: 10201,
        likeCount: 1,
        location: '경기 고양시 일산동구 고봉동',
        nickname: '고봉산이웃',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10201/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '고봉동 마을회관 옆 골목에서 큰길 반대쪽으로 뛰어갔어요. 오후 두 시쯤입니다.',
            createdAt: '2026-08-16T15:31:00+09:00',
            id: 10202,
            likeCount: 3,
            location: '경기 고양시 일산동구 고봉동',
            nickname: '봉구네',
            profileImageUrl: 'https://picsum.photos/seed/user-313/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content: '봉구가 낯선 사람을 보면 가까이 오는 편인가요?',
        createdAt: '2026-08-16T15:51:00+09:00',
        id: 10203,
        likeCount: 0,
        location: '경기 고양시 일산동구 고봉동',
        nickname: '두리보호자',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10203/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '겁이 많아서 부르면 더 멀리 갈 수 있어요. 보신 시각과 위치만 채팅으로 알려주세요.',
            createdAt: '2026-08-16T16:14:00+09:00',
            id: 10204,
            likeCount: 2,
            location: '경기 고양시 일산동구 고봉동',
            nickname: '봉구네',
            profileImageUrl: 'https://picsum.photos/seed/user-313/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '근처 산책 모임에도 봉구 사진이랑 이 글을 공유했어요. 저도 나가서 살펴볼게요.',
        createdAt: '2026-08-16T16:27:00+09:00',
        id: 10205,
        likeCount: 4,
        location: '경기 고양시 일산동구 고봉동',
        nickname: '마을한바퀴',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10205/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(314),
    id: 103,
    title: '광안리에 한달 살기 왔어요~',
    content: '광안리에서 지내며 발견한 동네 풍경을 공유합니다.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-15T15:00:00+09:00',
    location: '부산 수영구 광안제1동',
    tags: '광안리,한달살기,동네풍경',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-beach/240/240',
    comments: [
      {
        content:
          '한 달 살기 첫 주인가요? 이른 아침에 바닷가 걸어 보시면 밤이랑 분위기가 완전히 달라요.',
        createdAt: '2026-08-15T15:10:00+09:00',
        id: 10301,
        likeCount: 1,
        location: '부산 수영구 광안제1동',
        nickname: '광안주민',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10301/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '이제 사흘째예요. 오늘은 밤에만 걸었는데 내일은 해 뜰 때 나가 봐야겠어요.',
            createdAt: '2026-08-15T15:23:00+09:00',
            id: 10302,
            likeCount: 3,
            location: '부산 수영구 광안제1동',
            nickname: '광안리한달살이',
            profileImageUrl: 'https://picsum.photos/seed/user-314/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저는 비 온 뒤 모래사장에 다리 불빛이 길게 비칠 때가 제일 좋더라고요.',
        createdAt: '2026-08-15T15:39:00+09:00',
        id: 10303,
        likeCount: 0,
        location: '부산 수영구 광안제1동',
        nickname: '파도소리',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10303/72/72',
        replyCount: 0,
      },
      {
        content:
          '바다에서 두 블록만 안으로 들어가도 작은 빵집이랑 책방이 많아요.',
        createdAt: '2026-08-15T15:58:00+09:00',
        id: 10304,
        likeCount: 2,
        location: '부산 수영구 광안제1동',
        nickname: '부산살이',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10304/72/72',
        replyCount: 0,
      },
      {
        content:
          '같은 자리에서 한 달 동안 찍은 풍경을 나중에 모아 봐도 재미있겠어요.',
        createdAt: '2026-08-15T16:20:00+09:00',
        id: 10305,
        likeCount: 4,
        location: '부산 수영구 광안제1동',
        nickname: '필름한장',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10305/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(315),
    id: 104,
    title: '이게 뭐에쓰는 녀석일까요?',
    content: '집에서 발견했는데 어디에 사용하는 물건인지 궁금해요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-14T14:00:00+09:00',
    location: '충북 청주시 흥덕구 봉명1동',
    tags: '궁금해요,정보공유,동네질문',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-question/240/240',
    comments: [
      {
        content:
          '뒤쪽에 나사 구멍이나 붙였다 뗀 흔적이 있나요? 앞에서 보면 가구 부속 같기도 해요.',
        createdAt: '2026-08-14T14:06:00+09:00',
        id: 10401,
        likeCount: 1,
        location: '충북 청주시 흥덕구 봉명1동',
        nickname: '공구상자',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10401/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '뒤에는 작은 홈만 두 개 있어요. 서랍을 정리하다가 발견했습니다.',
            createdAt: '2026-08-14T14:15:00+09:00',
            id: 10402,
            likeCount: 3,
            location: '충북 청주시 흥덕구 봉명1동',
            nickname: '궁금한이웃',
            profileImageUrl: 'https://picsum.photos/seed/user-315/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '크기를 알면 용도를 짐작하기 쉬울 것 같아요. 동전이랑 같이 찍어 주실 수 있을까요?',
        createdAt: '2026-08-14T14:27:00+09:00',
        id: 10403,
        likeCount: 0,
        location: '충북 청주시 흥덕구 봉명1동',
        nickname: '살림탐정',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10403/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '긴 쪽이 손가락 두 마디 정도예요. 자를 옆에 두고 뒷면도 찍어 볼게요.',
            createdAt: '2026-08-14T14:42:00+09:00',
            id: 10404,
            likeCount: 2,
            location: '충북 청주시 흥덕구 봉명1동',
            nickname: '궁금한이웃',
            profileImageUrl: 'https://picsum.photos/seed/user-315/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저희 집 블라인드에 비슷한 모양의 부품이 있어요. 창가 쪽도 한번 비교해 보세요.',
        createdAt: '2026-08-14T15:00:00+09:00',
        id: 10405,
        likeCount: 4,
        location: '충북 청주시 흥덕구 봉명1동',
        nickname: '봉명이웃',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10405/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(316),
    id: 105,
    title: '안녕하세요 포항에 온지 얼마 안된 학생입니다',
    content: '포항에서 자주 가는 맛집이나 산책 코스를 추천해 주세요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-14T13:00:00+09:00',
    location: '경북 포항시 남구 지곡동',
    tags: '포항,맛집추천,동네정보',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-student/240/240',
    comments: [
      {
        content:
          '처음 오셨으면 지곡지 둘레를 걸어 보세요. 물가 따라 천천히 한 바퀴 돌기 좋아요.',
        createdAt: '2026-08-14T13:15:00+09:00',
        id: 10501,
        likeCount: 1,
        location: '경북 포항시 남구 지곡동',
        nickname: '지곡산책',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10501/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '학교 끝나고 걸을 만한 곳을 찾고 있었는데 가까워서 좋네요. 감사합니다!',
            createdAt: '2026-08-14T13:33:00+09:00',
            id: 10502,
            likeCount: 3,
            location: '경북 포항시 남구 지곡동',
            nickname: '포항새내기',
            profileImageUrl: 'https://picsum.photos/seed/user-316/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '효자동 쪽에 혼자 밥 먹기 좋은 작은 덮밥집이 많아요. 저는 점심시간 살짝 지나서 가요.',
        createdAt: '2026-08-14T13:54:00+09:00',
        id: 10503,
        likeCount: 0,
        location: '경북 포항시 남구 지곡동',
        nickname: '점심메뉴',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10503/72/72',
        replyCount: 0,
      },
      {
        content:
          '주말에는 영일대에서 바다 보며 걸어 보세요. 해 질 무렵에 가면 야경까지 볼 수 있어요.',
        createdAt: '2026-08-14T14:05:00+09:00',
        id: 10504,
        likeCount: 2,
        location: '경북 포항시 남구 지곡동',
        nickname: '바다좋아',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10504/72/72',
        replyCount: 0,
      },
      {
        content:
          '학생이면 이동 쪽 백반집도 둘러보세요. 매일 반찬이 달라서 자주 가도 덜 질려요.',
        createdAt: '2026-08-14T14:19:00+09:00',
        id: 10505,
        likeCount: 4,
        location: '경북 포항시 남구 지곡동',
        nickname: '포항선배',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10505/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(317),
    id: 106,
    title: '하늘이.. 반으로',
    content: '오늘 동네에서 본 신기한 하늘 풍경이에요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-14T12:00:00+09:00',
    location: '경기 안산시 상록구 이동',
    tags: '하늘,풍경,오늘의동네',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-sky/240/240',
    comments: [
      {
        content:
          '저도 같은 시간에 봤어요! 한쪽은 파랗고 다른 쪽은 회색이라 신기했어요.',
        createdAt: '2026-08-14T12:11:00+09:00',
        id: 10601,
        likeCount: 1,
        location: '경기 안산시 상록구 이동',
        nickname: '구름따라',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10601/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '사진으로 찍으면 경계가 흐려질 줄 알았는데 눈으로 보던 그대로 나왔어요.',
            createdAt: '2026-08-14T12:25:00+09:00',
            id: 10602,
            likeCount: 3,
            location: '경기 안산시 상록구 이동',
            nickname: '하늘수집가',
            profileImageUrl: 'https://picsum.photos/seed/user-317/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '어느 방향 보고 찍으셨어요? 저희 집 창문에서는 구름만 가득했어요.',
        createdAt: '2026-08-14T12:42:00+09:00',
        id: 10603,
        likeCount: 0,
        location: '경기 안산시 상록구 이동',
        nickname: '이동주민',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10603/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '한대앞역 쪽을 바라보고 찍었습니다. 몇 분 지나니 경계가 조금씩 움직이더라고요.',
            createdAt: '2026-08-14T13:02:00+09:00',
            id: 10604,
            likeCount: 2,
            location: '경기 안산시 상록구 이동',
            nickname: '하늘수집가',
            profileImageUrl: 'https://picsum.photos/seed/user-317/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '자로 선을 긋고 양쪽에 다른 색을 칠한 것 같네요. 오늘 하늘 놓쳤는데 사진 잘 봤어요.',
        createdAt: '2026-08-14T13:25:00+09:00',
        id: 10605,
        likeCount: 4,
        location: '경기 안산시 상록구 이동',
        nickname: '수채화',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10605/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(318),
    id: 107,
    title: '이게 뭘까요? ㅠㅠㅠㅠ',
    content: '처음 보는 물건이라 아시는 이웃분께 여쭤봅니다.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-13T15:00:00+09:00',
    location: '인천 미추홀구 도화동',
    tags: '고민,궁금해요,이웃도움',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-mystery/240/240',
    comments: [
      {
        content:
          '어디에서 발견하셨어요? 바깥에서 들어온 건지 집 안 물건에서 떨어진 건지 궁금하네요.',
        createdAt: '2026-08-13T15:07:00+09:00',
        id: 10701,
        likeCount: 1,
        location: '인천 미추홀구 도화동',
        nickname: '도화생활',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10701/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '현관 매트 아래에서 찾았어요. 어제 매트를 털 때는 못 봤던 것 같아요.',
            createdAt: '2026-08-13T15:17:00+09:00',
            id: 10702,
            likeCount: 3,
            location: '인천 미추홀구 도화동',
            nickname: '도화동고민상담소',
            profileImageUrl: 'https://picsum.photos/seed/user-318/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content: '사진으로는 말랑한 고무처럼 보이는데 단단한 재질인가요?',
        createdAt: '2026-08-13T15:30:00+09:00',
        id: 10703,
        likeCount: 0,
        location: '인천 미추홀구 도화동',
        nickname: '꼼꼼이',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10703/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '가볍고 단단해요. 한쪽에 작은 글씨가 있어서 확대해서 읽어 보려고요.',
            createdAt: '2026-08-13T15:46:00+09:00',
            id: 10704,
            likeCount: 2,
            location: '인천 미추홀구 도화동',
            nickname: '도화동고민상담소',
            profileImageUrl: 'https://picsum.photos/seed/user-318/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '신발장 문 안쪽에 붙은 마개랑 닮았어요. 다른 쪽 문에도 비슷한 게 있는지 보세요.',
        createdAt: '2026-08-13T16:05:00+09:00',
        id: 10705,
        likeCount: 4,
        location: '인천 미추홀구 도화동',
        nickname: '현관앞',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10705/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(319),
    id: 108,
    title: '이 친구 아시는 분 계신가요..',
    content: '동네에서 만난 친구인데 주인을 찾고 있는 것 같아요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-13T14:00:00+09:00',
    location: '경기 용인시 처인구 역북동',
    tags: '반려동물,제보,이웃찾기',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-friend/240/240',
    comments: [
      {
        content:
          '혹시 목걸이나 인식표가 보이나요? 근처에서 가족 찾는 글을 본 것 같아요.',
        createdAt: '2026-08-13T14:16:00+09:00',
        id: 10801,
        likeCount: 1,
        location: '경기 용인시 처인구 역북동',
        nickname: '역북산책',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10801/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '목걸이는 보이는데 글씨까지는 안 보여요. 마주친 장소를 채팅으로 알려드릴게요.',
            createdAt: '2026-08-13T14:35:00+09:00',
            id: 10802,
            likeCount: 3,
            location: '경기 용인시 처인구 역북동',
            nickname: '역북동집사',
            profileImageUrl: 'https://picsum.photos/seed/user-319/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '잃어버렸다는 글을 올린 보호자분께 이 사진을 보여드려도 될까요?',
        createdAt: '2026-08-13T14:44:00+09:00',
        id: 10803,
        likeCount: 0,
        location: '경기 용인시 처인구 역북동',
        nickname: '용인댕댕',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10803/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '네, 부탁드려요. 지금은 처음 본 곳에서 조금 떨어진 그늘 쪽에 있어요.',
            createdAt: '2026-08-13T14:56:00+09:00',
            id: 10804,
            likeCount: 2,
            location: '경기 용인시 처인구 역북동',
            nickname: '역북동집사',
            profileImageUrl: 'https://picsum.photos/seed/user-319/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저도 근처 동물병원에 사진을 보여 주고 아는 분이 계신지 물어볼게요.',
        createdAt: '2026-08-13T15:11:00+09:00',
        id: 10805,
        likeCount: 4,
        location: '경기 용인시 처인구 역북동',
        nickname: '이웃집마루',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10805/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(320),
    id: 109,
    title: '길 가다가 애견미용실 있길래 봤....',
    content: '산책하다 발견한 귀여운 동네 풍경을 공유해요.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-13T13:00:00+09:00',
    location: '서울 영등포구 당산제1동',
    tags: '애견미용,강아지,동네풍경',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-shop/240/240',
    comments: [
      {
        content:
          '저 작은 창에 얼굴을 쏙 내민 모습이 너무 귀엽네요. 지나가다 발걸음 멈출 만해요.',
        createdAt: '2026-08-13T13:12:00+09:00',
        id: 10901,
        likeCount: 1,
        location: '서울 영등포구 당산제1동',
        nickname: '당산멍멍',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10901/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '처음엔 인형인 줄 알았는데 제가 지나가니까 눈으로 따라오더라고요.',
            createdAt: '2026-08-13T13:27:00+09:00',
            id: 10902,
            likeCount: 3,
            location: '서울 영등포구 당산제1동',
            nickname: '당산산책러',
            profileImageUrl: 'https://picsum.photos/seed/user-320/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content: '우리 강아지도 미용 끝나면 저렇게 창가에서 저를 기다려요.',
        createdAt: '2026-08-13T13:45:00+09:00',
        id: 10903,
        likeCount: 0,
        location: '서울 영등포구 당산제1동',
        nickname: '몽실보호자',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10903/72/72',
        replyCount: 0,
      },
      {
        content:
          '저도 어제 같은 자리에서 봤어요. 꼬리만 쉴 새 없이 흔들던데요.',
        createdAt: '2026-08-13T14:06:00+09:00',
        id: 10904,
        likeCount: 2,
        location: '서울 영등포구 당산제1동',
        nickname: '강변산책',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10904/72/72',
        replyCount: 0,
      },
      {
        content:
          '표정이 꼭 오늘 미용 잘됐냐고 물어보는 것 같아요. 덕분에 웃고 갑니다.',
        createdAt: '2026-08-13T14:30:00+09:00',
        id: 10905,
        likeCount: 4,
        location: '서울 영등포구 당산제1동',
        nickname: '푸들친구',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-10905/72/72',
        replyCount: 0,
      },
    ],
  },
  {
    authorProfile: getUserProfile(321),
    id: 110,
    title: '무슨 벌레인가요?...',
    content: '집 근처에서 발견했는데 어떤 벌레인지 궁금합니다.',
    categoryCode: 'popular',
    categoryText: '인기글',
    createdAt: '2026-08-16T14:00:00+09:00',
    location: '대구 중구 남산1동',
    tags: '벌레,생활정보,궁금해요',
    likeCount: 6,
    commentCount: 5,
    viewCount: 0,
    imageUrl: 'https://picsum.photos/seed/neighborhood-bug/240/240',
    comments: [
      {
        content:
          '크기가 어느 정도였나요? 옆에 있는 잎이 작아서 그런지 사진으론 커 보여요.',
        createdAt: '2026-08-16T14:08:00+09:00',
        id: 11001,
        likeCount: 1,
        location: '대구 중구 남산1동',
        nickname: '남산마을',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-11001/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '손톱보다 조금 작았어요. 화분 받침 근처에서 한 마리만 봤습니다.',
            createdAt: '2026-08-16T14:19:00+09:00',
            id: 11002,
            likeCount: 3,
            location: '대구 중구 남산1동',
            nickname: '남산동박사',
            profileImageUrl: 'https://picsum.photos/seed/user-321/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '날개가 접혀 있는 건지 등 쪽에 무늬가 있는 건지 잘 안 보이네요. 옆에서 찍은 사진도 있나요?',
        createdAt: '2026-08-16T14:33:00+09:00',
        id: 11003,
        likeCount: 0,
        location: '대구 중구 남산1동',
        nickname: '자연관찰',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-11003/72/72',
        replyCount: 1,
        replies: [
          {
            content:
              '옆모습은 없고 위에서 찍은 사진이 하나 더 있어요. 무늬가 보이게 확대해 볼게요.',
            createdAt: '2026-08-16T14:50:00+09:00',
            id: 11004,
            likeCount: 2,
            location: '대구 중구 남산1동',
            nickname: '남산동박사',
            profileImageUrl: 'https://picsum.photos/seed/user-321/96/96',
            replyCount: 0,
          },
        ],
      },
      {
        content:
          '저도 비슷한 걸 화단에서 봤는데 이름은 모르겠어요. 종류를 알게 되시면 여기도 남겨주세요.',
        createdAt: '2026-08-16T15:10:00+09:00',
        id: 11005,
        likeCount: 4,
        location: '대구 중구 남산1동',
        nickname: '초록화분',
        profileImageUrl:
          'https://picsum.photos/seed/community-comment-11005/72/72',
        replyCount: 0,
      },
    ],
  },
];
