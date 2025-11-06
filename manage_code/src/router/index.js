	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import menzhenyisheng from '@/views/menzhenyisheng/list'
	import huanzhe from '@/views/huanzhe/list'
	import peizhenyuan from '@/views/peizhenyuan/list'
	import peizhendengji from '@/views/peizhendengji/list'
	import yuyuexinxi from '@/views/yuyuexinxi/list'
	import storeup from '@/views/storeup/list'
	import discussmenzhenyisheng from '@/views/discussmenzhenyisheng/list'
	import yuyueguahao from '@/views/yuyueguahao/list'
	import discusspeizhenyuan from '@/views/discusspeizhenyuan/list'
	import chat from '@/views/chat/list'
	import config from '@/views/config/list'
	import yisheng from '@/views/yisheng/list'
	import yishengCenter from '@/views/yisheng/center'
	import peizhenyuanRegister from '@/views/peizhenyuan/register'
	import peizhenyuanCenter from '@/views/peizhenyuan/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/yishengCenter',
			name: '医生个人中心',
			component: yishengCenter
		}
		,{
			path: '/peizhenyuanCenter',
			name: '陪诊员个人中心',
			component: peizhenyuanCenter
		}
		,{
			path: '/news',
			name: '公告信息',
			component: news
		}
		,{
			path: '/menzhenyisheng',
			name: '门诊医生',
			component: menzhenyisheng
		}
		,{
			path: '/huanzhe',
			name: '患者',
			component: huanzhe
		}
		,{
			path: '/peizhenyuan',
			name: '陪诊员',
			component: peizhenyuan
		}
		,{
			path: '/peizhendengji',
			name: '陪诊等级',
			component: peizhendengji
		}
		,{
			path: '/yuyuexinxi',
			name: '预约信息',
			component: yuyuexinxi
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/discussmenzhenyisheng',
			name: '门诊医生评论评论',
			component: discussmenzhenyisheng
		}
		,{
			path: '/yuyueguahao',
			name: '预约挂号',
			component: yuyueguahao
		}
		,{
			path: '/discusspeizhenyuan',
			name: '陪诊员评论评论',
			component: discusspeizhenyuan
		}
		,{
			path: '/chat',
			name: '客服聊天',
			component: chat
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/yisheng',
			name: '医生',
			component: yisheng
		}
		]
	},
	{
		path: '/peizhenyuanRegister',
		name: '陪诊员注册',
		component: peizhenyuanRegister
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
