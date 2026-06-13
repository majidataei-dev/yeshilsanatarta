<template>
	<v-card class="card" flat rounded="0" variant="text" image="@/assets/pics/bg01.jpg">
		<v-row>
			<v-sheet rounded="lg" class="v-col-12 v-col-lg-6 ma-auto" color="rgba(255 ,255, 255, .8)">
				<v-card-title class="text-center d-flex flex-column justify-center align-center">
					<v-img src="@/assets/pics/logo.png" alt="" width="120" />
					<v-col cols="auto" class="text-left">
						<div class="company-name">شرکت تولیدی بازرگانی یشیل صنعت آرتا</div>
						<small class="industry">سهامی خاص</small>
					</v-col>
				</v-card-title>
				<v-card-text class="text-center">
					<v-img src="@/assets/pics/maintance.gif" height="200"></v-img>
					<div>وبسایت در دست ساخت است</div>
					<v-row class="ma-0 timer flex-row-reverse" justify="center">
						<v-col cols="12" md="2" sm="3">
							<v-card class="text-center" theme="dark" rounded="lg">
								<v-card-text>
									<div>{{ days }}</div>
									<div>روز</div>
								</v-card-text>
							</v-card>
						</v-col>
						<v-col cols="12" md="2" sm="3">
							<v-card class="text-center" theme="dark" rounded="lg">
								<v-card-text>
									<div>{{ hours }}</div>
									<div>ساعت</div>
								</v-card-text>
							</v-card>
						</v-col>
						<v-col cols="12" md="2" sm="3">
							<v-card class="text-center" theme="dark" rounded="lg">
								<v-card-text>
									<div>{{ minutes }}</div>
									<div>دقیقه</div>
								</v-card-text>
							</v-card>
						</v-col>
						<v-col cols="12" md="2" sm="3">
							<v-card class="text-center" theme="dark" rounded="lg">
								<v-card-text>
									<div>{{ seconds }}</div>
									<div>ثانیه</div>
								</v-card-text>
							</v-card>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-text>
					<v-row class="ma-0">
						<v-col cols="12" md="6">
							<ul>
								<v-list-subheader>در مورد شرکت:</v-list-subheader>
								<li>وارد کننده انواع مواد بازیافت پلاستیکی، سلولوزی، فلزی و غیرفلزی</li>
								<li>تولید کننده پرک هات واش</li>
								<li>خرید و فروش مستقیم پت پرسی</li>
							</ul>
						</v-col>
						<v-col cols="12" md="6">
							<ul>
								<v-list-subheader>شماره تماس:</v-list-subheader>
								<li>
									<span dir="ltr">+98 914 376 1273-4</span>
								</li>
								<li>
									<span dir="ltr">+964 772 074 7108</span>
								</li>
								<li>
									<span dir="ltr">www.yeshilsanatarta.ir</span>
								</li>
								<li>
									<span dir="ltr">info@yeshilsanatarta.ir</span>
								</li>
							</ul>
						</v-col>
						<v-col cols="12" class="text-center">
							<v-btn icon="mdi-instagram" variant="text"></v-btn>
							<v-btn icon="mdi-twitter" class="mx-4" variant="text"></v-btn>
							<v-btn icon="mdi-github" variant="text"></v-btn>
						</v-col>
					</v-row>
				</v-card-text>
			</v-sheet>
		</v-row>
		<!-- <v-card-text class="pa-0">
			<v-row class="ma-0 pa-0">
				<v-col cols="12" md="6" class="right-col">
					<img src="@/assets/pics/logo.png" alt="">
					<v-card-text class="d-flex align-center flex-wrap">
						<v-col class="company-name d-flex mx-auto justify-center" cols="12" md="9">شرکت تولیدی بازرگانی یشیل صنعت آرتا</v-col>
						<v-col class="d-flex mx-auto justify-end py-0" cols="12" md="9"> 
							<span class="industry">سهامی خاص</span>
						</v-col>
					</v-card-text>
					<v-card-text>
					</v-card-text>
				</v-col>
				<v-col cols="12" md="6" class="left-col">
					<img src="@/assets/pics/bg01.jpg">
				</v-col>
				<v-col cols="12">
				</v-col>
			</v-row>
		</v-card-text> -->
	</v-card>
</template>

<script setup>
    definePageMeta({
        layout:'default'
    })
	import { ref, reactive, onMounted } from 'vue'
	const days = ref(30)
	const hours = ref(24)
	const minutes = ref(60)
	const seconds = ref(60)
	const data = reactive({
		countDown: [
			{ text:'روز', value: days.value, id:'days' },
			{ text:'ساعت', value: hours.value, id:'hours' },
			{ text:'دقیقه', value: minutes.value, id:'minutes' },
			{ text:'ثانیه', value: seconds.value, id:'second' },
		]
	})
	onMounted(()=>{
		countDownTimer()
	})

	// methods
	async function countDownTimer(){
		var t = Date.parse(new Date());
		setTimeout(() => {
			seconds.value = Math.floor((t / 1000) % 60)
			minutes.value = Math.floor((t / 1000 / 60) % 60)
			hours.value = Math.floor((t / (1000 * 60 * 60)) % 24)
			days.value = new Date().getDay()
			// Math.floor(t / (1000 * 60 * 60 * 60 * * 30 * 24))
			countDownTimer()
		}, 1000);
	}
</script>

<style lang="scss" scoped>
.card{
	position: relative;
	min-height: 100vh;
	align-items: stretch;
	display: flex;
	justify-content: center;
	align-items: center;
	& .company-name{
		font-size: 1.5rem;
		font-weight: bold;
		line-height: normal;
	}
	& .industry {
		font-size: .85rem;
		font-weight: 300;
	}
	& ul {
		text-align: right;
		& li{
			font-size: .9rem;
		}
		& li::marker{
			color: #017f40 !important;
		} 
	}
	& .right-col{
		text-align: center;
		& img {
			display: flex;
			margin: 2.2rem auto;
			height: 120px;
			object-fit: fill;
		}
    // list-style-type: square;
	}
	& .left-col{
		position: relative;
		align-self: stretch;
		& img{
			// position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			height: 100%;
			object-fit: fill;
			border-radius: 12px;
		}	
	}
}
</style>