-- 注意：请在你选定的数据库中执行本脚本。
-- 使用 npm run seed（emotion-universe-server）时，会按 .env 的 MYSQL_DATABASE 自动选择库，无需手写 USE。

SET NAMES utf8mb4;
SET collation_connection = 'utf8mb4_unicode_ci';
SET FOREIGN_KEY_CHECKS = 0;

-- 固定用户ID，便于后续数据关联
SET @uid = _utf8mb4'5a38d995-9b90-4b75-9f89-9bf95bcf11a1' COLLATE utf8mb4_unicode_ci;

START TRANSACTION;

-- -----------------------------
-- 0) 清理该用户旧数据（可重复执行）
-- -----------------------------
DELETE FROM ai_messages WHERE user_id = @uid;
DELETE FROM ai_sessions WHERE user_id = @uid;
DELETE FROM ai_memory WHERE user_id = @uid;
DELETE FROM weekly_reports WHERE user_id = @uid;
DELETE FROM emotion_entry_tags
WHERE entry_id IN (SELECT id FROM emotion_entries WHERE user_id = @uid);
DELETE FROM emotion_entries WHERE user_id = @uid;
DELETE FROM emotion_tags WHERE user_id = @uid;
DELETE FROM emotion_drafts WHERE user_id = @uid;
DELETE FROM tasks WHERE user_id = @uid;
DELETE FROM habit_checkins WHERE user_id = @uid;
DELETE FROM user_settings WHERE user_id = @uid;
DELETE FROM auth_tokens WHERE user_id = @uid;
DELETE FROM users WHERE id = @uid;

-- -----------------------------
-- 1) 用户基础信息
-- 说明：password_hash 先写 123456 便于你联调展示；
-- 后续接真实登录时请改为 bcrypt 哈希。
-- -----------------------------
INSERT INTO users (
  id, name, student_id, password_hash, avatar, status, last_login_at, created_at, updated_at
) VALUES (
  @uid, '卢酉杰', '3243012342', 'yy929369', 'Nova-42', 'active', NOW(), NOW(), NOW()
);

INSERT INTO user_settings (
  user_id, theme, color_scheme, reduced_motion, background_effects, companion_visible, updated_at
) VALUES (
  @uid, 'cosmos', 'dark', 0, 1, 1, NOW()
);

-- -----------------------------
-- 2) 情绪标签池
-- -----------------------------
INSERT INTO emotion_tags (user_id, tag, created_at) VALUES
(@uid, '考试周', NOW()),
(@uid, '论文', NOW()),
(@uid, 'DDL', NOW()),
(@uid, '宿舍', NOW()),
(@uid, '运动', NOW()),
(@uid, '睡眠', NOW()),
(@uid, '复习', NOW()),
(@uid, '焦虑', NOW()),
(@uid, '平稳', NOW()),
(@uid, '小确幸', NOW());

-- -----------------------------
-- 3) 情绪记录（近 12 天）
-- -----------------------------
INSERT INTO emotion_entries (
  id, user_id, emotion, intensity, category, note, summary, created_at, updated_at
) VALUES
('e1000000-0000-0000-0000-000000000001', @uid, 'anxious', 78, 'study', '论文和作业叠在一起，心里很紧，先拆成了三个小步骤。', '论文和作业叠在一起，先拆任务。', DATE_SUB(NOW(), INTERVAL 11 DAY), DATE_SUB(NOW(), INTERVAL 11 DAY)),
('e1000000-0000-0000-0000-000000000002', @uid, 'tired', 66, 'routine', '昨天睡得晚，今天效率一般，下午散步后好一些。', '睡眠不足，散步后恢复一点。', DATE_SUB(NOW(), INTERVAL 10 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY)),
('e1000000-0000-0000-0000-000000000003', @uid, 'calm', 58, 'life', '今天节奏比较稳，按计划完成了两件小事。', '节奏平稳，完成两件小事。', DATE_SUB(NOW(), INTERVAL 9 DAY), DATE_SUB(NOW(), INTERVAL 9 DAY)),
('e1000000-0000-0000-0000-000000000004', @uid, 'happy', 72, 'social', '和同学讨论项目后思路清晰很多，心情明显变好。', '项目讨论后心情变好。', DATE_SUB(NOW(), INTERVAL 8 DAY), DATE_SUB(NOW(), INTERVAL 8 DAY)),
('e1000000-0000-0000-0000-000000000005', @uid, 'anxious', 74, 'study', '临近检查点有点慌，但晚上把资料整理好了。', '检查点临近，整理资料后缓和。', DATE_SUB(NOW(), INTERVAL 7 DAY), DATE_SUB(NOW(), INTERVAL 7 DAY)),
('e1000000-0000-0000-0000-000000000006', @uid, 'sad', 61, 'family', '和家里电话后有点想家，后来和室友聊了聊。', '想家，和室友聊天后好些。', DATE_SUB(NOW(), INTERVAL 6 DAY), DATE_SUB(NOW(), INTERVAL 6 DAY)),
('e1000000-0000-0000-0000-000000000007', @uid, 'calm', 55, 'routine', '作息今天比较规律，晚上没有刷太久手机。', '作息规律，状态平稳。', DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY)),
('e1000000-0000-0000-0000-000000000008', @uid, 'happy', 76, 'study', '上午专注做了一轮番茄钟，任务推进很明显。', '番茄钟推进明显。', DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_SUB(NOW(), INTERVAL 4 DAY)),
('e1000000-0000-0000-0000-000000000009', @uid, 'tired', 63, 'life', '天气闷有点疲惫，喝水和早睡后第二天轻松些。', '疲惫，补水早睡后好转。', DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),
('e1000000-0000-0000-0000-000000000010', @uid, 'calm', 57, 'study', '今天按优先级做事，虽然慢但很稳。', '按优先级推进，节奏稳定。', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),
('e1000000-0000-0000-0000-000000000011', @uid, 'happy', 80, 'study', '任务清单基本清空，晚上状态很轻松。', '清单清空，状态轻松。', DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
('e1000000-0000-0000-0000-000000000012', @uid, 'calm', 60, 'life', '今天保持了平稳节奏，准备继续推进明天计划。', '平稳节奏，准备明日计划。', NOW(), NOW());

-- -----------------------------
-- 4) 情绪记录-标签关联
-- -----------------------------
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000001', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('论文', 'DDL', '焦虑');
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000002', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('睡眠');
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000003', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('平稳');
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000004', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('小确幸');
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000005', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('复习', '焦虑');
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000008', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('复习', '论文');
INSERT INTO emotion_entry_tags (entry_id, tag_id)
SELECT 'e1000000-0000-0000-0000-000000000011', id FROM emotion_tags WHERE user_id = @uid AND tag IN ('小确幸', '平稳');

-- -----------------------------
-- 5) 情绪草稿
-- -----------------------------
INSERT INTO emotion_drafts (
  user_id, emotion, intensity, category, note, tags_json, updated_at
) VALUES (
  @uid, 'calm', 58, 'study', '今天保持节奏，不追求一次做完。', JSON_ARRAY('平稳', '复习'), NOW()
);

-- -----------------------------
-- 6) 习惯打卡（近 10 天）
-- -----------------------------
-- sleep
INSERT INTO habit_checkins (user_id, habit_id, date_key, completed, created_at, updated_at) VALUES
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 9 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 8 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 7 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 6 DAY), 0, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 1, NOW(), NOW()),
(@uid, 'sleep', CURDATE(), 1, NOW(), NOW());

-- water
INSERT INTO habit_checkins (user_id, habit_id, date_key, completed, created_at, updated_at) VALUES
(@uid, 'water', DATE_SUB(CURDATE(), INTERVAL 6 DAY), 1, NOW(), NOW()),
(@uid, 'water', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 1, NOW(), NOW()),
(@uid, 'water', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 1, NOW(), NOW()),
(@uid, 'water', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 1, NOW(), NOW()),
(@uid, 'water', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 1, NOW(), NOW()),
(@uid, 'water', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 1, NOW(), NOW()),
(@uid, 'water', CURDATE(), 1, NOW(), NOW());

-- exercise
INSERT INTO habit_checkins (user_id, habit_id, date_key, completed, created_at, updated_at) VALUES
(@uid, 'exercise', DATE_SUB(CURDATE(), INTERVAL 8 DAY), 1, NOW(), NOW()),
(@uid, 'exercise', DATE_SUB(CURDATE(), INTERVAL 6 DAY), 1, NOW(), NOW()),
(@uid, 'exercise', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 1, NOW(), NOW()),
(@uid, 'exercise', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 1, NOW(), NOW()),
(@uid, 'exercise', CURDATE(), 1, NOW(), NOW());

-- study
INSERT INTO habit_checkins (user_id, habit_id, date_key, completed, created_at, updated_at) VALUES
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 9 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 8 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 7 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 6 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 1, NOW(), NOW()),
(@uid, 'study', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 1, NOW(), NOW()),
(@uid, 'study', CURDATE(), 1, NOW(), NOW());

-- earlySleep
INSERT INTO habit_checkins (user_id, habit_id, date_key, completed, created_at, updated_at) VALUES
(@uid, 'earlySleep', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 1, NOW(), NOW()),
(@uid, 'earlySleep', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 1, NOW(), NOW()),
(@uid, 'earlySleep', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 0, NOW(), NOW()),
(@uid, 'earlySleep', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 1, NOW(), NOW()),
(@uid, 'earlySleep', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 1, NOW(), NOW()),
(@uid, 'earlySleep', CURDATE(), 1, NOW(), NOW());

-- -----------------------------
-- 7) 今日任务 + 最近任务
-- -----------------------------
INSERT INTO tasks (
  id, user_id, date_key, title, note, priority, completed, completed_at, created_at, updated_at
) VALUES
('t1000000-0000-0000-0000-000000000001', @uid, CURDATE(), '完成数据库后端接口设计初稿', '先完成用户与情绪模块接口', 'high', 1, NOW(), NOW(), NOW()),
('t1000000-0000-0000-0000-000000000002', @uid, CURDATE(), '25分钟专注实现登录接口', '番茄钟一轮，只做 auth/login', 'medium', 0, NULL, NOW(), NOW()),
('t1000000-0000-0000-0000-000000000003', @uid, CURDATE(), '整理明日任务清单', '拆成3个小步骤', 'low', 0, NULL, NOW(), NOW()),
('t1000000-0000-0000-0000-000000000004', @uid, DATE_SUB(CURDATE(), INTERVAL 1 DAY), '完成 Analytics 聚合字段定义', '确定 trend / ratio / risks 字段', 'high', 1, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
('t1000000-0000-0000-0000-000000000005', @uid, DATE_SUB(CURDATE(), INTERVAL 2 DAY), '补充 Habits streak 逻辑', '检查连续天数边界', 'medium', 1, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY));

-- -----------------------------
-- 8) 周报与成长
-- -----------------------------
INSERT INTO weekly_reports (
  user_id, week_start, week_end, avg_intensity, summary_text, risk_text, highlights_json, created_at
) VALUES
(
  @uid,
  DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY),
  DATE_ADD(DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY), INTERVAL 6 DAY),
  64.20,
  '本周整体情绪由焦虑逐步回稳，学习场景仍是主要触发来源。',
  '在高压学习阶段容易出现焦虑峰值，建议继续拆分任务并保持规律作息。',
  JSON_ARRAY('连续记录 10+ 天', '学习习惯保持稳定', '任务完成率提升'),
  NOW()
);

-- -----------------------------
-- 9) AI 预留数据（可展示）
-- -----------------------------
INSERT INTO ai_sessions (
  id, user_id, title, mode, context_json, created_at, updated_at
) VALUES
(
  's1000000-0000-0000-0000-000000000001',
  @uid,
  '考试周减压对话',
  'companion',
  JSON_OBJECT('current_emotion', 'anxious', 'focus', 'study', 'goal', '稳定节奏'),
  NOW(),
  NOW()
);

INSERT INTO ai_messages (
  session_id, user_id, role, content, tokens, sentiment, metadata_json, created_at
) VALUES
('s1000000-0000-0000-0000-000000000001', @uid, 'user', '我最近有点焦虑，任务很多。', 18, 'negative', JSON_OBJECT('source', 'web'), NOW()),
('s1000000-0000-0000-0000-000000000001', @uid, 'assistant', '先把任务拆成最小一步，我们只完成第一步就好。', 28, 'neutral', JSON_OBJECT('strategy', 'task_split'), NOW());

INSERT INTO ai_memory (
  user_id, memory_type, memory_key, memory_value, confidence, last_used_at, created_at, updated_at
) VALUES
(@uid, 'preference', 'tone', '温柔、务实、步骤清晰', 0.92, NOW(), NOW(), NOW()),
(@uid, 'goal', 'short_term', '稳定作息并完成后端接入', 0.88, NOW(), NOW(), NOW()),
(@uid, 'emotion_pattern', 'study_anxious', '学习压力阶段焦虑上升，拆分任务有效缓解', 0.90, NOW(), NOW(), NOW());

COMMIT;

SET FOREIGN_KEY_CHECKS = 1;

-- 快速检查
SELECT id, name, student_id, avatar, created_at FROM users WHERE id = @uid;
SELECT COUNT(*) AS emotion_count FROM emotion_entries WHERE user_id = @uid;
SELECT COUNT(*) AS habit_checkin_count FROM habit_checkins WHERE user_id = @uid;
SELECT COUNT(*) AS task_count FROM tasks WHERE user_id = @uid;
