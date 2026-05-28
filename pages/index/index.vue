<template>
	<view class="page">
		<view class="content">
			<text class="title">项目已准备好</text>
			<text class="description">这里是一个干净的起始页，可以直接开始业务开发。</text>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'IndexPage'
	}
</script>

<style scoped lang="scss">
	.page {
		min-height: 100vh;
		padding: 48rpx;
		background: #ffffff;
		box-sizing: border-box;
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: 16rpx;
	}

	.title {
		font-size: 40rpx;
		font-weight: 600;
		color: #111827;
	}

	.description {
		font-size: 28rpx;
		line-height: 1.6;
		color: #4b5563;
	}
</style>