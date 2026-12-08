/* global Shopware */

import template from './sw-order.html.twig';
import './sw-order.scss';

const {Component, Context} = Shopware;
const Criteria = Shopware.Data.Criteria;

const vrpaymentFormattedHandlerIdentifier = 'handler_vrpaymentpayment_vrpaymentpaymenthandler';

Component.override('sw-order-detail', {
	template,

	data() {
		return {
			isVRPaymentPayment: false
		};
	},

	computed: {
		isEditable() {
			return !this.isVRPaymentPayment || this.$route.name !== 'vrpayment.order.detail';
		},
		showTabs() {
			return true;
		}
	},

	watch: {
		orderId: {
			deep: true,
			handler() {
				const orderId = this.orderId;
				this.isVRPaymentPayment = false;
				if (!orderId) {
					return;
				}

				const orderRepository = this.repositoryFactory.create('order');
				const orderCriteria = new Criteria(1, 1);
				orderCriteria.addAssociation('transactions.paymentMethod');
				const transactionsCriteria = orderCriteria.getAssociation('transactions');
				transactionsCriteria.addSorting(Criteria.sort('createdAt', 'DESC'));
				transactionsCriteria.addSorting(Criteria.sort('id', 'DESC'));
				transactionsCriteria.setLimit(1);

				return orderRepository.get(orderId, Context.api, orderCriteria).then((order) => {
					if (this.orderId !== orderId) {
						return;
					}

					const transaction = order.transactions?.[0];
					this.isVRPaymentPayment = order.amountTotal > 0
						&& transaction?.paymentMethod?.formattedHandlerIdentifier === vrpaymentFormattedHandlerIdentifier
						&& Boolean(transaction.customFields?.vrpayment_transaction_id);
				}).catch(() => {
					if (this.orderId === orderId) {
						this.isVRPaymentPayment = false;
					}
				});
			},
			immediate: true
		}
	}
});
