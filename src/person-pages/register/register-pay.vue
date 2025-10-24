 /*
  * @Description: 考辅报名支付页
  * @Version: 1.0.0
  * QWJ
  */
<template>
    <view class="register-pay">
      <!-- top -->
			<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="订单详情"
				@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
      <!-- content -->
      <view class="container">

        <view class="title">目前报名课程：</view>

        <view class="subject">
          <view class="subject-item"><view class="iconfont icon-a-baomingxuanzhong"></view>政治(线上)</view>
          <view class="subject-item"><view class="iconfont icon-a-baomingxuanzhong"></view>英语(线上)</view>
          <view class="subject-item" :style="{'marginRight':'0'}"><view class="iconfont icon-a-baomingxuanzhong"></view>数学(线上)</view>
          <view class="subject-item"><view class="iconfont icon-a-baomingweixuanzhong-13"></view>政治(线下)</view>
          <view class="subject-item"><view class="iconfont icon-a-baomingweixuanzhong-13"></view>英语(线下)</view>
          <view class="subject-item" :style="{'marginRight':'0'}"><view class="iconfont icon-a-baomingweixuanzhong-13"></view>数学(线下)</view>
        </view>

        <view class="divide-line"  :style="{'margin':'28rpx 0'}"></view>

        <view class="title">总计(元)</view>

        <view class="total-money">￥1200.00</view>

        <view class="money-info">
          <view class="money-info-text">已&nbsp;&nbsp;&nbsp;付(元)</view>
          <view class="money-info-num" :style="{'color':'rgb(3, 68, 98)'}">￥600.00</view>
        </view>
        
        <view class="divide-line"></view>
        
        <view class="money-info">
          <view class="money-info-text">补差额(元)</view>
          <view class="money-info-num money-info-noNum">—</view>
        </view>

        <view class="divide-line"></view>

        <view class="money-info">
          <view class="money-info-text">可退款(元)</view>
          <view class="money-info-num">￥600.00</view>
        </view>

        <view class="divide-line"></view> 

        <view class="tip">*如需退款，请加企业微信联系老师申请退款</view>

        <view class="tip1">手机：13361886382(微信同号)&nbsp;&nbsp;孙老师</view>

        <view class="tip2">18916759591(微信同号)&nbsp;&nbsp;孙老师</view>

        <view class="submit">立即支付</view>

      </view>

    </view>
</template>

<script>

export default {
  data(){
    return {

    }
  }
}
</script>

<style scoped lang='scss'>
  .register-pay{

    .container{
      width: 90%;
      margin: 30rpx 5%;
      .title{
        font-weight: 600;
        font-size: 36rpx;
        color: black;
        margin: 20rpx 0;
      }

      .subject{
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        .subject-item{
          font-size: 30rpx;
          margin: 20rpx 36rpx;
          margin-left: 0;
          width: 200rpx;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: row;
          .iconfont{
            position: relative;
            right: 14rpx;
            font-size: 28rpx;
            display: inline-block;
          }
          .icon-a-lujing3{
            color:green;
          }
          .icon-a-baomingxuanzhong{
            color:rgb(74, 144, 226);
          }
          .icon-a-lujing1{
            color:red;
          }
        }
      }

      .divide-line{
        width: 100%;
        height: 1rpx;
        background-color: rgba(143, 140, 140,0.7);
        margin: 0 auto;
        margin-bottom: 48rpx;
      }

      .total-money{
        margin-bottom: 48rpx;
        font-size: 80rpx;
        font-weight: 600;
        text-align: center;
      }

      .money-info{
        display: flex;
        justify-content: center;
        align-items: center;
        .money-info-text{
          flex: 5;
        } 
        .money-info-num{
          color: rgb(208, 40, 40);
          flex: 6;
        }
        .money-info-noNum{
          font-weight: 600;
          color:rgb(113, 113, 113);
          position: relative;
          bottom: 10rpx;
          flex:5;
        }
      }

      .tip{
        color:rgb(208, 40, 40);
        font-size: 32rpx;
        font-weight: 600;
        text-align: center;
        margin-bottom: 30rpx;
      }

      .tip1{
        margin-bottom: 16rpx;
        color:#858585;
        font-size: 32rpx;
        text-align: center;
      }

      .tip2{
        color:#858585;
        font-size: 32rpx;
        text-align: center;
        padding-left: 92rpx;
      }

      .submit{
        height: 100rpx;
        width: 100%;
        background-color: rgb(3, 68, 98);
        color:white;
        font-weight: 600;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 10rpx;
        font-size: 36rpx;
        position: relative;
        top: 100rpx;
      }

    }

  }
</style>  
