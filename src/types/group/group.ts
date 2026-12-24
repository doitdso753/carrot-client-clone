import type { CommunityComment, CommunityItem } from '@/types/community';
import type { UserProfile } from '@/types/user-profile.ts';

export type GroupMemberRole = 'SUPER_HOST' | 'MANAGER' | 'MEMBER';

export type GroupMember = UserProfile & {
  introduction?: string;
  role: GroupMemberRole;
};

export type GroupScheduleStatus = 'closed' | 'ended' | 'open';

export type GroupSchedule = {
  currentMemberCount: number;
  date: string;
  id: number;
  isPublic: boolean;
  maximumMemberCount: number;
  status: GroupScheduleStatus;
  time: string;
  title: string;
};

export type GroupPostContentItem =
  | {
      text: string;
      type: 'text';
    }
  | {
      imageUrl: string;
      type: 'picture';
    }
  | {
      schedule: GroupSchedule;
      type: 'schedule';
    }
  | {
      challenge: {
        metadata: string;
        title: string;
      };
      type: 'challenge';
    };

export type GroupPost = Omit<CommunityItem, 'tags'> & {
  contentItems?: readonly GroupPostContentItem[];
  isPublic: boolean;
};

export type GroupPostCommentItem = CommunityComment;

export type GroupPostComment = {
  comments: readonly GroupPostCommentItem[];
  postId: number;
};

export type GroupCategoryItem = {
  categoryCode: string;
  categoryText: string;
  id: number;
};

export type GroupItem = {
  albumImageUrls: string[];
  boardMenuItems: readonly GroupCategoryItem[];
  categoryCode: string;
  categoryText: string;
  description: string;
  id: number;
  imageUrl: string;
  location: string;
  memberCount: number;
  members: readonly GroupMember[];
  postCount: number;
  posts: readonly GroupPost[];
  schedules: readonly GroupSchedule[];
  title: string;
};
