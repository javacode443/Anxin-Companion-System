-- MySQL dump 10.13  Distrib 5.7.31, for Linux (x86_64)
--
-- Host: localhost    Database: cl82525347
-- ------------------------------------------------------
-- Server version	5.7.31

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `cl82525347`
--

/*!40000 DROP DATABASE IF EXISTS `cl82525347`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `cl82525347` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;

USE `cl82525347`;

--
-- Table structure for table `chat`
--

DROP TABLE IF EXISTS `chat`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `chat` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `adminid` bigint(20) DEFAULT NULL COMMENT '管理员id',
  `ask` longtext COMMENT '提问内容',
  `reply` longtext COMMENT '回复内容',
  `isreply` int(11) DEFAULT NULL COMMENT '是否回复',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=87 DEFAULT CHARSET=utf8 COMMENT='客服聊天';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chat`
--

LOCK TABLES `chat` WRITE;
/*!40000 ALTER TABLE `chat` DISABLE KEYS */;
INSERT INTO `chat` VALUES (81,'2024-04-28 06:57:17',1,'提问内容1','回复内容1',1,1),(82,'2024-04-28 06:57:17',2,'提问内容2','回复内容2',2,2),(83,'2024-04-28 06:57:17',3,'提问内容3','回复内容3',3,3),(84,'2024-04-28 06:57:17',4,'提问内容4','回复内容4',4,4),(85,'2024-04-28 06:57:17',5,'提问内容5','回复内容5',5,5),(86,'2024-04-28 06:57:17',6,'提问内容6','回复内容6',6,6);
/*!40000 ALTER TABLE `chat` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `config`
--

DROP TABLE IF EXISTS `config`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `config` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `name` varchar(100) NOT NULL COMMENT '配置参数名称',
  `value` varchar(100) DEFAULT NULL COMMENT '配置参数值',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8 COMMENT='配置文件';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `config`
--

LOCK TABLES `config` WRITE;
/*!40000 ALTER TABLE `config` DISABLE KEYS */;
INSERT INTO `config` VALUES (1,'swiper1','file/swiperPicture1.jpg'),(2,'swiper2','file/swiperPicture2.jpg'),(3,'swiper3','file/swiperPicture3.jpg');
/*!40000 ALTER TABLE `config` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `discussmenzhenyisheng`
--

DROP TABLE IF EXISTS `discussmenzhenyisheng`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `discussmenzhenyisheng` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint(20) NOT NULL COMMENT '关联表id',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `avatarurl` longtext COMMENT '头像',
  `nickname` varchar(200) DEFAULT NULL COMMENT '用户名',
  `content` longtext NOT NULL COMMENT '评论内容',
  `reply` longtext COMMENT '回复内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='门诊医生评论表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `discussmenzhenyisheng`
--

LOCK TABLES `discussmenzhenyisheng` WRITE;
/*!40000 ALTER TABLE `discussmenzhenyisheng` DISABLE KEYS */;
/*!40000 ALTER TABLE `discussmenzhenyisheng` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `discusspeizhenyuan`
--

DROP TABLE IF EXISTS `discusspeizhenyuan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `discusspeizhenyuan` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint(20) NOT NULL COMMENT '关联表id',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `avatarurl` longtext COMMENT '头像',
  `nickname` varchar(200) DEFAULT NULL COMMENT '用户名',
  `content` longtext NOT NULL COMMENT '评论内容',
  `reply` longtext COMMENT '回复内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='陪诊员评论表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `discusspeizhenyuan`
--

LOCK TABLES `discusspeizhenyuan` WRITE;
/*!40000 ALTER TABLE `discusspeizhenyuan` DISABLE KEYS */;
/*!40000 ALTER TABLE `discusspeizhenyuan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `huanzhe`
--

DROP TABLE IF EXISTS `huanzhe`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `huanzhe` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `huanzhezhanghao` varchar(200) NOT NULL COMMENT '患者账号',
  `huanzhemima` varchar(200) NOT NULL COMMENT '患者密码',
  `huanzhexingming` varchar(200) NOT NULL COMMENT '患者姓名',
  `touxiang` longtext COMMENT '头像',
  `xingbie` varchar(200) DEFAULT NULL COMMENT '性别',
  `shoujihaoma` varchar(200) DEFAULT NULL COMMENT '手机号码',
  `nianling` varchar(200) DEFAULT NULL COMMENT '年龄',
  PRIMARY KEY (`id`),
  UNIQUE KEY `huanzhezhanghao` (`huanzhezhanghao`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8 COMMENT='患者';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `huanzhe`
--

LOCK TABLES `huanzhe` WRITE;
/*!40000 ALTER TABLE `huanzhe` DISABLE KEYS */;
INSERT INTO `huanzhe` VALUES (41,'2024-04-28 06:57:17','患者账号1','123456','患者姓名1','file/huanzheTouxiang1.jpg','男','19819881111','年龄1'),(42,'2024-04-28 06:57:17','患者账号2','123456','患者姓名2','file/huanzheTouxiang2.jpg','男','19819881112','年龄2'),(43,'2024-04-28 06:57:17','患者账号3','123456','患者姓名3','file/huanzheTouxiang3.jpg','男','19819881113','年龄3'),(44,'2024-04-28 06:57:17','患者账号4','123456','患者姓名4','file/huanzheTouxiang4.jpg','男','19819881114','年龄4'),(45,'2024-04-28 06:57:17','患者账号5','123456','患者姓名5','file/huanzheTouxiang5.jpg','男','19819881115','年龄5'),(46,'2024-04-28 06:57:17','患者账号6','123456','患者姓名6','file/huanzheTouxiang6.jpg','男','19819881116','年龄6');
/*!40000 ALTER TABLE `huanzhe` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `menu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `menujson` longtext COMMENT '菜单',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8 COMMENT='菜单';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
INSERT INTO `menu` VALUES (1,'2024-04-28 06:57:17','[{\"backMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-goods\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"menu\":\"轮播图\",\"menuJump\":\"列表\",\"tableName\":\"config\"}],\"fontClass\":\"icon-common35\",\"menu\":\"管理员管理\",\"unicode\":\"&#xee8c;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-skin\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"menu\":\"医生\",\"menuJump\":\"列表\",\"tableName\":\"yisheng\"},{\"appFrontIcon\":\"cuIcon-qrcode\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"menu\":\"患者\",\"menuJump\":\"列表\",\"tableName\":\"huanzhe\"}],\"fontClass\":\"icon-user3\",\"menu\":\"用户管理\",\"unicode\":\"&#xef99;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-shop\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"menu\":\"门诊医生\",\"menuJump\":\"列表\",\"tableName\":\"menzhenyisheng\"},{\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"查看\",\"删除\"],\"menu\":\"预约挂号\",\"menuJump\":\"列表\",\"tableName\":\"yuyueguahao\"}],\"fontClass\":\"icon-common3\",\"menu\":\"门诊医生管理\",\"unicode\":\"&#xeda5;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-qrcode\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"menu\":\"陪诊等级\",\"menuJump\":\"列表\",\"tableName\":\"peizhendengji\"},{\"appFrontIcon\":\"cuIcon-phone\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"menu\":\"陪诊员\",\"menuJump\":\"列表\",\"tableName\":\"peizhenyuan\"},{\"appFrontIcon\":\"cuIcon-camera\",\"buttons\":[\"查看\",\"删除\"],\"menu\":\"预约信息\",\"menuJump\":\"列表\",\"tableName\":\"yuyuexinxi\"}],\"fontClass\":\"icon-user7\",\"menu\":\"陪诊员管理\",\"unicode\":\"&#xef9d;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"删除\"],\"menu\":\"客服聊天\",\"menuJump\":\"列表\",\"tableName\":\"chat\"}],\"fontClass\":\"icon-common40\",\"menu\":\"客服聊天管理\",\"unicode\":\"&#xeebb;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-newshot\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"menu\":\"公告信息\",\"menuJump\":\"列表\",\"tableName\":\"news\"}],\"fontClass\":\"icon-common42\",\"menu\":\"公告信息管理\",\"unicode\":\"&#xef24;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-pay\",\"buttons\":[\"预约\"],\"menu\":\"陪诊员\",\"menuJump\":\"列表\",\"tableName\":\"peizhenyuan\"}],\"menu\":\"陪诊员管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-full\",\"buttons\":[\"挂号\"],\"menu\":\"门诊医生\",\"menuJump\":\"列表\",\"tableName\":\"menzhenyisheng\"}],\"menu\":\"门诊医生管理\"}],\"hasBackLogin\":\"是\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"否\",\"hasFrontRegister\":\"否\",\"roleName\":\"管理员\",\"tableName\":\"users\"},{\"backMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"查看\",\"删除\",\"审核\"],\"menu\":\"预约挂号\",\"menuJump\":\"列表\",\"tableName\":\"yuyueguahao\"}],\"fontClass\":\"icon-common3\",\"menu\":\"门诊医生管理\",\"unicode\":\"&#xeda5;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-pay\",\"buttons\":[\"预约\"],\"menu\":\"陪诊员\",\"menuJump\":\"列表\",\"tableName\":\"peizhenyuan\"}],\"menu\":\"陪诊员管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-full\",\"buttons\":[\"挂号\"],\"menu\":\"门诊医生\",\"menuJump\":\"列表\",\"tableName\":\"menzhenyisheng\"}],\"menu\":\"门诊医生管理\"}],\"hasBackLogin\":\"是\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"否\",\"hasFrontRegister\":\"否\",\"roleName\":\"医生\",\"tableName\":\"yisheng\"},{\"backMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"查看\",\"删除\",\"支付\"],\"menu\":\"预约挂号\",\"menuJump\":\"列表\",\"tableName\":\"yuyueguahao\"}],\"fontClass\":\"icon-common3\",\"menu\":\"门诊医生管理\",\"unicode\":\"&#xeda5;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-camera\",\"buttons\":[\"查看\",\"删除\",\"支付\"],\"menu\":\"预约信息\",\"menuJump\":\"列表\",\"tableName\":\"yuyuexinxi\"}],\"fontClass\":\"icon-user7\",\"menu\":\"陪诊员管理\",\"unicode\":\"&#xef9d;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"删除\"],\"menu\":\"客服聊天\",\"menuJump\":\"列表\",\"tableName\":\"chat\"}],\"fontClass\":\"icon-common40\",\"menu\":\"客服聊天管理\",\"unicode\":\"&#xeebb;\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-clothes\",\"buttons\":[\"查看\"],\"menu\":\"我的收藏\",\"menuJump\":\"1\",\"tableName\":\"storeup\"}],\"fontClass\":\"icon-common35\",\"menu\":\"我的收藏管理\",\"unicode\":\"&#xee8c;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-pay\",\"buttons\":[\"预约\"],\"menu\":\"陪诊员\",\"menuJump\":\"列表\",\"tableName\":\"peizhenyuan\"}],\"menu\":\"陪诊员管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-full\",\"buttons\":[\"挂号\"],\"menu\":\"门诊医生\",\"menuJump\":\"列表\",\"tableName\":\"menzhenyisheng\"}],\"menu\":\"门诊医生管理\"}],\"hasBackLogin\":\"否\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"是\",\"hasFrontRegister\":\"否\",\"roleName\":\"患者\",\"tableName\":\"huanzhe\"},{\"backMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-camera\",\"buttons\":[\"查看\",\"审核\",\"删除\"],\"menu\":\"预约信息\",\"menuJump\":\"列表\",\"tableName\":\"yuyuexinxi\"}],\"fontClass\":\"icon-user7\",\"menu\":\"陪诊员管理\",\"unicode\":\"&#xef9d;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-pay\",\"buttons\":[\"预约\"],\"menu\":\"陪诊员\",\"menuJump\":\"列表\",\"tableName\":\"peizhenyuan\"}],\"menu\":\"陪诊员管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-full\",\"buttons\":[\"挂号\"],\"menu\":\"门诊医生\",\"menuJump\":\"列表\",\"tableName\":\"menzhenyisheng\"}],\"menu\":\"门诊医生管理\"}],\"hasBackLogin\":\"是\",\"hasBackRegister\":\"是\",\"hasFrontLogin\":\"否\",\"hasFrontRegister\":\"否\",\"roleName\":\"陪诊员\",\"tableName\":\"peizhenyuan\"}]');
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menzhenyisheng`
--

DROP TABLE IF EXISTS `menzhenyisheng`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `menzhenyisheng` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `yishengzhanghao` varchar(200) DEFAULT NULL COMMENT '医生账号',
  `yishengxingming` varchar(200) DEFAULT NULL COMMENT '医生姓名',
  `lianxidianhua` varchar(200) DEFAULT NULL COMMENT '联系电话',
  `zhaopian` longtext COMMENT '照片',
  `keshi` varchar(200) DEFAULT NULL COMMENT '科室',
  `keyueshijian` varchar(200) DEFAULT NULL COMMENT '可约时间',
  `guahaofei` double DEFAULT NULL COMMENT '挂号费',
  `renshu` int(11) DEFAULT NULL COMMENT '可挂号人数',
  `jianjie` longtext COMMENT '简介',
  `storeupnum` int(11) DEFAULT NULL COMMENT '收藏数量',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=57 DEFAULT CHARSET=utf8 COMMENT='门诊医生';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menzhenyisheng`
--

LOCK TABLES `menzhenyisheng` WRITE;
/*!40000 ALTER TABLE `menzhenyisheng` DISABLE KEYS */;
INSERT INTO `menzhenyisheng` VALUES (51,'2024-04-28 06:57:17','医生账号1','医生姓名1','19819881111','file/menzhenyishengZhaopian1.jpg,file/menzhenyishengZhaopian2.jpg,file/menzhenyishengZhaopian3.jpg','科室1','可约时间1',1,1,'简介1',1,1),(52,'2024-04-28 06:57:17','医生账号2','医生姓名2','19819881112','file/menzhenyishengZhaopian2.jpg,file/menzhenyishengZhaopian3.jpg,file/menzhenyishengZhaopian4.jpg','科室2','可约时间2',2,2,'简介2',2,2),(53,'2024-04-28 06:57:17','医生账号3','医生姓名3','19819881113','file/menzhenyishengZhaopian3.jpg,file/menzhenyishengZhaopian4.jpg,file/menzhenyishengZhaopian5.jpg','科室3','可约时间3',3,3,'简介3',3,3),(54,'2024-04-28 06:57:17','医生账号4','医生姓名4','19819881114','file/menzhenyishengZhaopian4.jpg,file/menzhenyishengZhaopian5.jpg,file/menzhenyishengZhaopian6.jpg','科室4','可约时间4',4,4,'简介4',4,4),(55,'2024-04-28 06:57:17','医生账号5','医生姓名5','19819881115','file/menzhenyishengZhaopian5.jpg,file/menzhenyishengZhaopian6.jpg,file/menzhenyishengZhaopian7.jpg','科室5','可约时间5',5,5,'简介5',5,5),(56,'2024-04-28 06:57:17','医生账号6','医生姓名6','19819881116','file/menzhenyishengZhaopian6.jpg,file/menzhenyishengZhaopian7.jpg,file/menzhenyishengZhaopian8.jpg','科室6','可约时间6',6,6,'简介6',6,6);
/*!40000 ALTER TABLE `menzhenyisheng` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `news`
--

DROP TABLE IF EXISTS `news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `news` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `title` varchar(200) NOT NULL COMMENT '标题',
  `introduction` longtext COMMENT '简介',
  `picture` longtext NOT NULL COMMENT '图片',
  `content` longtext NOT NULL COMMENT '内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=97 DEFAULT CHARSET=utf8 COMMENT='公告信息';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `news`
--

LOCK TABLES `news` WRITE;
/*!40000 ALTER TABLE `news` DISABLE KEYS */;
INSERT INTO `news` VALUES (91,'2024-04-28 06:57:17','青花瓷','素胚勾勒出青花笔锋浓转淡，瓶身描绘的牡丹一如你初妆，冉冉檀香透过窗心事我了然，宣上走笔至此搁一半，釉色渲染仕女图韵味被私藏，而你嫣然的一笑如含苞待放，你的美缕飘散，去到我去不了的地方，天青色等烟雨 而我在等你，炊烟袅袅升起','file/newsPicture1.jpg','素胚勾勒出青花笔锋浓转淡，瓶身描绘的牡丹一如你初妆，冉冉檀香透过窗心事我了然，宣上走笔至此搁一半，釉色渲染仕女图韵味被私藏，而你嫣然的一笑如含苞待放，你的美缕飘散，去到我去不了的地方，天青色等烟雨 而我在等你，炊烟袅袅升起， 隔江千万里，在瓶底书前朝的飘逸，就当我为遇见你伏笔，天青色等烟雨， 而我在等你，月色被打捞起， 晕开了局，如传世的青花瓷自顾自美丽，你眼带笑意，色白花青的锦鲤跃然于碗底，临摹宋体落款时却惦记着你，你隐藏在窑烧里千年的秘密，极细腻犹如绣花针落地，帘外芭蕉惹骤雨门环惹铜绿，而我路过那江南小镇惹了你，在泼墨山水画里，你从墨色深处被隐去，天青色等烟雨 ，而我在等你，炊烟袅袅升起 ，隔江千万里，在瓶底书汉隶仿前朝的飘逸，就当我为遇见你伏笔，天色等烟雨 ，而我在等你，月色被打捞起， 晕开了结局，如传世的青花瓷自顾自美丽，你眼带笑意，天青色等烟雨 ，而我在等你，炊烟袅袅升起 ，隔江千万里，在瓶底书汉隶仿前朝的飘逸，就当我为遇见你伏笔，天青色等烟雨， 而我在等你，月色被打捞起 ，晕开了结局，如传世的青花瓷自顾自美丽，你眼带笑意。'),(92,'2024-04-28 06:57:17','理想三旬','雨后有车驶来，驶过暮色苍白，旧铁皮往南开，恋人已不在，收听浓烟下的，诗歌电台，不动情的咳嗽，至少看起来，归途也还可爱，琴弦少了姿态，再不见那夜里，听歌的小孩，时光匆匆独白，将颠沛磨成卡带，已枯倦的情怀，踏碎成年代，就老去吧，孤独别醒来，你渴望的离开，只是无处停摆，就歌唱吧，眼睛眯起来，而热泪的崩坏，只是没抵达的存在','file/newsPicture2.jpg','雨后有车驶来，驶过暮色苍白，旧铁皮往南开，恋人已不在，收听浓烟下的，诗歌电台，不动情的咳嗽，至少看起来，归途也还可爱，琴弦少了姿态，再不见那夜里，听歌的小孩，时光匆匆独白，将颠沛磨成卡带，已枯倦的情怀，踏碎成年代，就老去吧，孤独别醒来，你渴望的离开，只是无处停摆，就歌唱吧，眼睛眯起来，而热泪的崩坏，只是没抵达的存在，青春又醉倒在，籍籍无名的怀，靠嬉笑来虚度，聚散得慷慨，辗转却去不到，对的站台，如果漂泊是成长，必经的路牌，你迷醒岁月中，那贫瘠的未来，像遗憾季节里，未结果的爱，弄脏了每一页诗，吻最疼痛的告白，而风声吹到这，已不需要释怀，就老去吧，孤独别醒来，渴望的离开只是无处停摆就歌唱吧，眼睛眯起来而热泪的崩坏，只是没抵达的存在，就甜蜜地忍耐，繁星润湿窗台，光影跳动着像在，困倦里说爱，再无谓的感慨，以为明白，梦倒塌的地方，今已爬满青苔。'),(93,'2024-04-28 06:57:17','七里香','窗外的麻雀在电线杆上多嘴，你说这一句很有夏天的感觉，手中的铅笔在纸上来来回回，我用几行字形容你是我的谁，秋刀鱼的滋味猫跟你都想了解，初恋的香味就这样被我们寻回，那温暖的阳光像刚摘的鲜艳草莓，你说你舍不得吃掉这一种感觉，雨下整夜我的爱溢出就像雨水，院子落叶跟我的思念厚厚一叠','file/newsPicture3.jpg','窗外的麻雀在电线杆上多嘴，你说这一句很有夏天的感觉，手中的铅笔在纸上来来回回，我用几行字形容你是我的谁，秋刀鱼的滋味猫跟你都想了解，初恋的香味就这样被我们寻回，那温暖的阳光像刚摘的鲜艳草莓，你说你舍不得吃掉这一种感觉，雨下整夜我的爱溢出就像雨水，院子落叶跟我的思念厚厚一叠，几句是非也无法将我的热情冷却，你出现在我诗的每一页，雨下整夜我的爱溢出就像雨水，窗台蝴蝶像诗里纷飞的美丽章节，我接着写，把永远爱你写进诗的结尾，你是我唯一想要的了解，雨下整夜我的爱溢出就像雨水，院子落叶跟我的思念厚厚一叠，几句是非也无法将我的热情冷却，你出现在我诗的每一页，那饱满的稻穗幸福了这个季节，而你的脸颊像田里熟透的番茄，你突然对我说七里香的名字很美，我此刻却只想亲吻你倔强的嘴，雨下整夜我的爱溢出就像雨水，院子落叶跟我的思念厚厚一叠，几句是非也无法将我的热情冷却，你出现在我诗的每一页，整夜我的爱溢出就像雨水，窗台蝴蝶像诗里纷飞的美丽章节，我接着写，把永远爱你写进诗的结尾，是我唯一想要的了解。'),(94,'2024-04-28 06:57:17','江南','风到这里就是粘，粘住过客的思念，雨到了这里缠成线，缠着我们流连人世间，你在身边就是缘，缘分写在三生石上面，爱有万分之一甜，宁愿我就葬在这一点，圈圈圆圆圈圈，天天年年天天的我，深深看你的脸，生气的温柔，埋怨的温柔的脸','file/newsPicture4.jpg','风到这里就是粘，粘住过客的思念，雨到了这里缠成线，缠着我们流连人世间，你在身边就是缘，缘分写在三生石上面，爱有万分之一甜，宁愿我就葬在这一点，圈圈圆圆圈圈，天天年年天天的我，深深看你的脸，生气的温柔，埋怨的温柔的脸，不懂爱恨情愁煎熬的我们，都以为相爱就像风云的善变，相信爱一天抵过永远，在这一刹那冻结了时间，不懂怎么表现温柔的我们，还以为殉情只是古老的传言，离愁能有多痛痛有多浓，当梦被埋在江南烟雨中，心碎了才懂，圈圈圆圆圈圈，天天年年天天的我，深深看你的脸，生气的温柔，埋怨的温柔的脸，不懂爱恨情愁煎熬的我们，都以为相爱就像风云的善变，相信爱一天 抵过永远，在这一刹那冻结了时间，不懂怎么表现温柔的我们，还以为殉情只是古老的传言，离愁能有多痛 痛有多浓，当梦被埋在江南烟雨中，心碎了才懂，相信爱一天抵过永远。在这一刹那冻结了时间，不懂怎么表现温柔的我们，还以为殉情只是古老的传言，离愁能有多痛 痛有多浓，当梦被埋在江南烟雨中，心碎了才懂。'),(95,'2024-04-28 06:57:17','那些你很冒险的梦','当两颗心开始震动，当你瞳孔学会闪躲，当爱慢慢被遮住只剩下黑，距离像影子被拉拖，当爱的故事剩听说，我找不到你单纯的面孔，当生命每分每秒都为你转动，心多执着就加倍心痛，那些你很冒险的梦， 我陪你去疯，折纸飞机碰到雨天终究会坠落','file/newsPicture5.jpg','当两颗心开始震动，当你瞳孔学会闪躲，当爱慢慢被遮住只剩下黑，距离像影子被拉拖，当爱的故事剩听说，我找不到你单纯的面孔，当生命每分每秒都为你转动，心多执着就加倍心痛，那些你很冒险的梦， 我陪你去疯，折纸飞机碰到雨天终究会坠落，太残忍的话我直说 因为爱很重，你却不想懂 只往反方向走，当爱的故事剩听说，我找不到你单纯的面孔，当生命每分每秒都为你转动，心有多执着就加倍心痛，那些你很冒险的梦 我陪你去疯，折纸飞机 碰到雨天 终究会坠落，太残忍的话我直说 因为爱很重，你却不想懂 只往反方向走，我不想放手 你松开的左手，你爱的放纵 我白不回天空，我输了 累了，但你再也 不回头，那些你很冒险的梦 我陪你去疯，折纸飞机 碰到雨天 终究会坠落，太残忍的话我直说 因为爱很重，你却不想懂 只往反方向走，你真的不懂 我的爱已降落。'),(96,'2024-04-28 06:57:17','孤勇者','都，是勇敢的，你额头的伤口 你的 不同 你犯的错，都 不必隐藏，你破旧的玩偶 你的 面具 你的自我，他们说 要带着光 驯服每一头怪兽，他们说 要缝好你的伤，没有人爱小丑 为何孤独 不可 光荣，人只有不完美 值得歌颂，谁说污泥满身的不算英雄，爱你孤身走暗巷，爱你不跪的模样，爱你对峙过绝望','file/newsPicture6.jpg','都，是勇敢的，你额头的伤口 你的 不同 你犯的错，都 不必隐藏，你破旧的玩偶 你的 面具 你的自我，他们说 要带着光 驯服每一头怪兽，他们说 要缝好你的伤，没有人爱小丑 为何孤独 不可 光荣，人只有不完美 值得歌颂，谁说污泥满身的不算英雄，爱你孤身走暗巷，爱你不跪的模样，爱你对峙过绝望，不肯哭一场，爱你破烂的衣裳，却敢堵命运的枪，爱你和我那么像，缺口都一样，去吗 配吗 这褴褛的披风，战吗 战啊 以最卑微的梦，致那黑夜中的呜咽与怒吼，谁说站在光里的才算英雄，他们说 要戒了你的狂，就像擦掉了污垢，他们说 要顺台阶而上，而代价是低头，那就让我 不可 乘风，你一样骄傲着 那种孤勇，谁说对弈平凡的不算英雄，爱你孤身走暗巷 爱你不跪的模样，爱你对峙过绝望 不肯哭一场，爱你破烂的衣裳 却敢堵命运的枪，爱你和我那么像 缺口都一样，去吗 配吗 这褴褛的披风，战吗 战啊 以最卑微的梦，致那黑夜中的呜咽与怒吼，谁说站在光里的才算英雄，你的斑驳 与众不同 与众不同，你的沉默 震耳欲聋 震耳欲聋，You Are The Hero，爱你孤身走暗巷 爱你不跪的模样，爱你对峙过绝望 不肯哭一场，爱你来自于蛮荒 一生不借谁的光，你将造你的城邦 在废墟之上，去吗 去啊 以最卑微的梦，战吗 战啊 以最孤高的梦，致那黑夜中的呜咽与怒吼，谁说站在光里的才算英雄。');
/*!40000 ALTER TABLE `news` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `peizhendengji`
--

DROP TABLE IF EXISTS `peizhendengji`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `peizhendengji` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `peizhendengji` varchar(200) NOT NULL COMMENT '陪诊等级',
  `peizhenfeiyong` double NOT NULL COMMENT '陪诊费用',
  PRIMARY KEY (`id`),
  UNIQUE KEY `peizhendengji` (`peizhendengji`)
) ENGINE=InnoDB AUTO_INCREMENT=107 DEFAULT CHARSET=utf8 COMMENT='陪诊等级';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `peizhendengji`
--

LOCK TABLES `peizhendengji` WRITE;
/*!40000 ALTER TABLE `peizhendengji` DISABLE KEYS */;
INSERT INTO `peizhendengji` VALUES (101,'2024-04-28 06:57:17','陪诊等级1',1),(102,'2024-04-28 06:57:17','陪诊等级2',2),(103,'2024-04-28 06:57:17','陪诊等级3',3),(104,'2024-04-28 06:57:17','陪诊等级4',4),(105,'2024-04-28 06:57:17','陪诊等级5',5),(106,'2024-04-28 06:57:17','陪诊等级6',6);
/*!40000 ALTER TABLE `peizhendengji` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `peizhenyuan`
--

DROP TABLE IF EXISTS `peizhenyuan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `peizhenyuan` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `peizhenyuanzhanghao` varchar(200) DEFAULT NULL COMMENT '陪诊员账号',
  `denglumima` varchar(200) DEFAULT NULL COMMENT '登录密码',
  `peizhenyuanxingming` varchar(200) DEFAULT NULL COMMENT '陪诊员姓名',
  `zhaopian` longtext COMMENT '照片',
  `zhiweileixing` varchar(200) DEFAULT NULL COMMENT '职位类型',
  `xingbie` varchar(200) DEFAULT NULL COMMENT '性别',
  `lianxidianhua` varchar(200) DEFAULT NULL COMMENT '联系电话',
  `storeupnum` int(11) DEFAULT NULL COMMENT '收藏数量',
  PRIMARY KEY (`id`),
  UNIQUE KEY `peizhenyuanzhanghao` (`peizhenyuanzhanghao`)
) ENGINE=InnoDB AUTO_INCREMENT=117 DEFAULT CHARSET=utf8 COMMENT='陪诊员';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `peizhenyuan`
--

LOCK TABLES `peizhenyuan` WRITE;
/*!40000 ALTER TABLE `peizhenyuan` DISABLE KEYS */;
INSERT INTO `peizhenyuan` VALUES (111,'2024-04-28 06:57:17','陪诊员账号1','123456','陪诊员姓名1','file/peizhenyuanZhaopian1.jpg','职位类型1','男','19819881111',1),(112,'2024-04-28 06:57:17','陪诊员账号2','123456','陪诊员姓名2','file/peizhenyuanZhaopian2.jpg','职位类型2','男','19819881112',2),(113,'2024-04-28 06:57:17','陪诊员账号3','123456','陪诊员姓名3','file/peizhenyuanZhaopian3.jpg','职位类型3','男','19819881113',3),(114,'2024-04-28 06:57:17','陪诊员账号4','123456','陪诊员姓名4','file/peizhenyuanZhaopian4.jpg','职位类型4','男','19819881114',4),(115,'2024-04-28 06:57:17','陪诊员账号5','123456','陪诊员姓名5','file/peizhenyuanZhaopian5.jpg','职位类型5','男','19819881115',5),(116,'2024-04-28 06:57:17','陪诊员账号6','123456','陪诊员姓名6','file/peizhenyuanZhaopian6.jpg','职位类型6','男','19819881116',6);
/*!40000 ALTER TABLE `peizhenyuan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `storeup`
--

DROP TABLE IF EXISTS `storeup`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `storeup` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint(20) DEFAULT NULL COMMENT 'refid',
  `tablename` varchar(200) DEFAULT NULL COMMENT '表名',
  `name` varchar(200) NOT NULL COMMENT '名称',
  `picture` longtext NOT NULL COMMENT '图片',
  `type` varchar(200) DEFAULT NULL COMMENT '类型(1:收藏,21:赞,22:踩,31:竞拍参与,41:关注)',
  `inteltype` varchar(200) DEFAULT NULL COMMENT '推荐类型',
  `remark` varchar(200) DEFAULT NULL COMMENT '备注',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='我的收藏';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `storeup`
--

LOCK TABLES `storeup` WRITE;
/*!40000 ALTER TABLE `storeup` DISABLE KEYS */;
/*!40000 ALTER TABLE `storeup` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `token`
--

DROP TABLE IF EXISTS `token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `token` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `username` varchar(100) NOT NULL COMMENT '用户名',
  `tablename` varchar(100) DEFAULT NULL COMMENT '表名',
  `role` varchar(100) DEFAULT NULL COMMENT '角色',
  `token` varchar(200) NOT NULL COMMENT '密码',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '新增时间',
  `expiratedtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '过期时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8 COMMENT='token表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `token`
--

LOCK TABLES `token` WRITE;
/*!40000 ALTER TABLE `token` DISABLE KEYS */;
INSERT INTO `token` VALUES (1,41,'患者账号1','huanzhe','患者','zoybb3ipdnfebp9busf5yt2t9y4zxr02','2024-04-28 07:02:24','2024-04-28 08:02:25');
/*!40000 ALTER TABLE `token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) NOT NULL COMMENT '用户名',
  `password` varchar(200) NOT NULL COMMENT '密码',
  `role` varchar(200) DEFAULT NULL COMMENT '角色',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8 COMMENT='管理员';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'2024-04-28 06:57:17','admin','admin','管理员');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yisheng`
--

DROP TABLE IF EXISTS `yisheng`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yisheng` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `yishengzhanghao` varchar(200) NOT NULL COMMENT '医生账号',
  `yishengmima` varchar(200) NOT NULL COMMENT '医生密码',
  `yishengxingming` varchar(200) NOT NULL COMMENT '医生姓名',
  `zhaopian` longtext COMMENT '照片',
  `xingbie` varchar(200) DEFAULT NULL COMMENT '性别',
  `lianxidianhua` varchar(200) DEFAULT NULL COMMENT '联系电话',
  `shanzhanglingyu` varchar(200) DEFAULT NULL COMMENT '擅长领域',
  `keshi` varchar(200) DEFAULT NULL COMMENT '科室',
  `zhicheng` varchar(200) DEFAULT NULL COMMENT '职称',
  PRIMARY KEY (`id`),
  UNIQUE KEY `yishengzhanghao` (`yishengzhanghao`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8 COMMENT='医生';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yisheng`
--

LOCK TABLES `yisheng` WRITE;
/*!40000 ALTER TABLE `yisheng` DISABLE KEYS */;
INSERT INTO `yisheng` VALUES (31,'2024-04-28 06:57:17','医生账号1','123456','医生姓名1','file/yishengZhaopian1.jpg','男','19819881111','擅长领域1','科室1','职称1'),(32,'2024-04-28 06:57:17','医生账号2','123456','医生姓名2','file/yishengZhaopian2.jpg','男','19819881112','擅长领域2','科室2','职称2'),(33,'2024-04-28 06:57:17','医生账号3','123456','医生姓名3','file/yishengZhaopian3.jpg','男','19819881113','擅长领域3','科室3','职称3'),(34,'2024-04-28 06:57:17','医生账号4','123456','医生姓名4','file/yishengZhaopian4.jpg','男','19819881114','擅长领域4','科室4','职称4'),(35,'2024-04-28 06:57:17','医生账号5','123456','医生姓名5','file/yishengZhaopian5.jpg','男','19819881115','擅长领域5','科室5','职称5'),(36,'2024-04-28 06:57:17','医生账号6','123456','医生姓名6','file/yishengZhaopian6.jpg','男','19819881116','擅长领域6','科室6','职称6');
/*!40000 ALTER TABLE `yisheng` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yuyueguahao`
--

DROP TABLE IF EXISTS `yuyueguahao`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yuyueguahao` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `yuyuebianhao` varchar(200) DEFAULT NULL COMMENT '预约编号',
  `yishengzhanghao` varchar(200) DEFAULT NULL COMMENT '医生账号',
  `yishengxingming` varchar(200) DEFAULT NULL COMMENT '医生姓名',
  `keshi` varchar(200) DEFAULT NULL COMMENT '科室',
  `guahaofei` double DEFAULT NULL COMMENT '挂号费',
  `renshu` int(11) DEFAULT NULL COMMENT '可挂号人数',
  `yuyueshijian` datetime DEFAULT NULL COMMENT '预约时间',
  `huanzhezhanghao` varchar(200) DEFAULT NULL COMMENT '患者账号',
  `huanzhexingming` varchar(200) DEFAULT NULL COMMENT '患者姓名',
  `ispay` varchar(200) DEFAULT NULL COMMENT '是否支付',
  `jiwangbingshi` longtext COMMENT '既往病史',
  `sfsh` varchar(200) DEFAULT NULL COMMENT '是否审核',
  `shhf` longtext COMMENT '回复内容',
  PRIMARY KEY (`id`),
  UNIQUE KEY `yuyuebianhao` (`yuyuebianhao`)
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8 COMMENT='预约挂号';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yuyueguahao`
--

LOCK TABLES `yuyueguahao` WRITE;
/*!40000 ALTER TABLE `yuyueguahao` DISABLE KEYS */;
INSERT INTO `yuyueguahao` VALUES (61,'2024-04-28 06:57:17','1111111111','医生账号1','医生姓名1','科室1',1,1,'2024-04-28 14:57:17','患者账号1','患者姓名1','未支付','既往病史1','是',''),(62,'2024-04-28 06:57:17','2222222222','医生账号2','医生姓名2','科室2',2,2,'2024-04-28 14:57:17','患者账号2','患者姓名2','未支付','既往病史2','是',''),(63,'2024-04-28 06:57:17','3333333333','医生账号3','医生姓名3','科室3',3,3,'2024-04-28 14:57:17','患者账号3','患者姓名3','未支付','既往病史3','是',''),(64,'2024-04-28 06:57:17','4444444444','医生账号4','医生姓名4','科室4',4,4,'2024-04-28 14:57:17','患者账号4','患者姓名4','未支付','既往病史4','是',''),(65,'2024-04-28 06:57:17','5555555555','医生账号5','医生姓名5','科室5',5,5,'2024-04-28 14:57:17','患者账号5','患者姓名5','未支付','既往病史5','是',''),(66,'2024-04-28 06:57:17','6666666666','医生账号6','医生姓名6','科室6',6,6,'2024-04-28 14:57:17','患者账号6','患者姓名6','未支付','既往病史6','是','');
/*!40000 ALTER TABLE `yuyueguahao` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yuyuexinxi`
--

DROP TABLE IF EXISTS `yuyuexinxi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yuyuexinxi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `peizhenyuanzhanghao` varchar(200) DEFAULT NULL COMMENT '陪诊员账号',
  `peizhenyuanxingming` varchar(200) NOT NULL COMMENT '陪诊员姓名',
  `zhiweileixing` varchar(200) NOT NULL COMMENT '职位类型',
  `huanzhezhanghao` varchar(200) DEFAULT NULL COMMENT '患者账号',
  `huanzhexingming` varchar(200) DEFAULT NULL COMMENT '患者姓名',
  `peizhendengji` varchar(200) NOT NULL COMMENT '陪诊等级',
  `peizhenfeiyong` varchar(200) NOT NULL COMMENT '陪诊费用',
  `yuyueshijian` datetime DEFAULT NULL COMMENT '预约时间',
  `tijiaoshijian` datetime DEFAULT NULL COMMENT '提交时间',
  `sfsh` varchar(200) DEFAULT NULL COMMENT '是否审核',
  `shhf` longtext COMMENT '回复内容',
  `ispay` varchar(200) DEFAULT NULL COMMENT '是否支付',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=127 DEFAULT CHARSET=utf8 COMMENT='预约信息';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yuyuexinxi`
--

LOCK TABLES `yuyuexinxi` WRITE;
/*!40000 ALTER TABLE `yuyuexinxi` DISABLE KEYS */;
INSERT INTO `yuyuexinxi` VALUES (121,'2024-04-28 06:57:17','陪诊员账号1','陪诊员姓名1','职位类型1','患者账号1','患者姓名1','陪诊等级1','陪诊费用1','2024-04-28 14:57:17','2024-04-28 14:57:17','是','','未支付'),(122,'2024-04-28 06:57:17','陪诊员账号2','陪诊员姓名2','职位类型2','患者账号2','患者姓名2','陪诊等级2','陪诊费用2','2024-04-28 14:57:17','2024-04-28 14:57:17','是','','未支付'),(123,'2024-04-28 06:57:17','陪诊员账号3','陪诊员姓名3','职位类型3','患者账号3','患者姓名3','陪诊等级3','陪诊费用3','2024-04-28 14:57:17','2024-04-28 14:57:17','是','','未支付'),(124,'2024-04-28 06:57:17','陪诊员账号4','陪诊员姓名4','职位类型4','患者账号4','患者姓名4','陪诊等级4','陪诊费用4','2024-04-28 14:57:17','2024-04-28 14:57:17','是','','未支付'),(125,'2024-04-28 06:57:17','陪诊员账号5','陪诊员姓名5','职位类型5','患者账号5','患者姓名5','陪诊等级5','陪诊费用5','2024-04-28 14:57:17','2024-04-28 14:57:17','是','','未支付'),(126,'2024-04-28 06:57:17','陪诊员账号6','陪诊员姓名6','职位类型6','患者账号6','患者姓名6','陪诊等级6','陪诊费用6','2024-04-28 14:57:17','2024-04-28 14:57:17','是','','未支付');
/*!40000 ALTER TABLE `yuyuexinxi` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-05-02 18:20:37
