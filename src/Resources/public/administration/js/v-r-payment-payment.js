(()=>{var I=`{% block sw_order_detail_content_tabs_general %}
    {% parent %}

{# sw-tabs-item will dissappear. See: https://github.com/shopware/shopware/blob/trunk/UPGRADE-6.7.md#sw-tabs-is-removed #}
<sw-tabs-item v-if="isVRPaymentPayment"
			  :route="{ name: 'vrpayment.order.detail', params: { id: $route.params.id } }"
			  :title="$tc('vrpayment-order.header')">
	{{ $tc('vrpayment-order.header') }}
</sw-tabs-item>
{% endblock %}

{% block sw_order_detail_actions_slot_smart_bar_actions %}
<template v-if="isEditable">
	{% parent %}
</template>
{% endblock %}
`;var{Component:re,Context:C}=Shopware,oe=Shopware.Data.Criteria,se="handler_vrpaymentpayment_vrpaymentpaymenthandler";re.override("sw-order-detail",{template:I,data(){return{isVRPaymentPayment:!1}},computed:{isEditable(){return!this.isVRPaymentPayment||this.$route.name!=="vrpayment.order.detail"},showTabs(){return!0}},watch:{orderId:{deep:!0,handler(){if(!this.orderId){this.setIsVRPaymentPayment(null);return}let e=this.repositoryFactory.create("order"),t=new oe(1,1);t.addAssociation("transactions"),e.get(this.orderId,C.api,t).then(a=>{if(a.amountTotal<=0||a.transactions.length<=0||!a.transactions[0].paymentMethodId){this.setIsVRPaymentPayment(null);return}let n=a.transactions[0].paymentMethodId;n!=null&&this.setIsVRPaymentPayment(n)})},immediate:!0}},methods:{setIsVRPaymentPayment(e){if(!e)return;this.repositoryFactory.create("payment_method").get(e,C.api).then(a=>{this.isVRPaymentPayment=a.formattedHandlerIdentifier===se})}}});var E=`{% block vrpayment_order_action_completion %}
<sw-modal variant="small"
		  :title="$tc(\`vrpayment-order.modal.title.capture\`)"
		  @modal-close="$emit('modal-close')">

	{% block vrpayment_order_action_completion_amount %}
		<mt-checkbox
				:label="$tc('vrpayment-order.captureAction.button.text')"
				v-model:checked="isCompletion">
        </mt-checkbox>
	{% endblock %}

	{% block vrpayment_order_action_completion_confirm_button %}
	<template #modal-footer>
		<mt-button variant="primary"
				   @click="completion">
			{{ $tc('vrpayment-order.refundAction.confirmButton.text') }}
		</mt-button>
	</template>
	{% endblock %}

	<mt-loader v-if="isLoading"></mt-loader>
</sw-modal>
{% endblock %}
`;var{Component:ce,Mixin:de,Filter:me,Utils:S}=Shopware;ce.register("vrpayment-order-action-completion",{template:E,inject:["VRPaymentTransactionCompletionService"],mixins:[de.getByName("notification")],props:{transactionData:{type:Object,required:!0}},data(){return{isLoading:!0,isCompletion:!1}},computed:{dateFilter(){return me.getByName("date")}},created(){this.createdComponent()},methods:{createdComponent(){this.isLoading=!1},completion(){this.isCompletion&&(this.isLoading=!0,this.VRPaymentTransactionCompletionService.createTransactionCompletion(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.captureAction.successTitle"),message:this.$tc("vrpayment-order.captureAction.successMessage")}),this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${S.createId()}`)})}).catch(e=>{try{this.createNotificationError({title:e.response.data.errors[0].title,message:e.response.data.errors[0].detail,autoClose:!1})}catch{this.createNotificationError({title:e.title,message:e.message,autoClose:!1})}finally{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${S.createId()}`)})}}))}}});var w=`{% block vrpayment_order_action_refund %}
<sw-modal variant="small"
		  :title="$tc(\`vrpayment-order.modal.title.refund\`)"
		  @modal-close="$emit('modal-close')">

	{% block vrpayment_order_action_refund_amount %}

		<mt-number-field
			:max="this.$parent.$parent.itemRefundableQuantity"
			:min="0"
			 v-model="refundQuantity"
			number-type="int"
			 :label="$tc('vrpayment-order.refund.refundQuantity.label')">
		</mt-number-field>

		<div>
			{{ $tc('vrpayment-order.refundAction.maxAvailableItemsToRefund') }}:
			<b>{{ this.$parent.$parent.itemRefundableQuantity }}</b>
		</div>
	{% endblock %}

	{% block vrpayment_order_action_refund_confirm_button %}
	<template #modal-footer>
		<mt-button variant="primary" @click="refund()">
			{{ $tc('vrpayment-order.refundAction.confirmButton.text') }}
		</mt-button>
	</template>
	{% endblock %}

	<mt-loader v-if="isLoading"></mt-loader>
</sw-modal>
{% endblock %}
`;var{Component:pe,Mixin:he,Filter:fe,Utils:A}=Shopware;pe.register("vrpayment-order-action-refund",{template:w,inject:["VRPaymentRefundService"],mixins:[he.getByName("notification")],props:{transactionData:{type:Object,required:!0},orderId:{type:String,required:!0}},data(){return{refundQuantity:0,isLoading:!0,currentLineItem:""}},computed:{dateFilter(){return fe.getByName("date")}},created(){this.createdComponent()},methods:{createdComponent(){this.isLoading=!1,this.refundQuantity=1},refund(){this.isLoading=!0,this.VRPaymentRefundService.createRefund(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id,this.refundQuantity,this.$parent.$parent.currentLineItem).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.refundAction.successTitle"),message:this.$tc("vrpayment-order.refundAction.successMessage")}),this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${A.createId()}`)})}).catch(e=>{try{var t=e?.response?.data?.errors?.[0]?.title??this.$tc("vrpayment-order.refundAction.refundCreateError.errorTitle"),a;switch(e.response.data){case"refundQuantityZero":a=this.$tc("vrpayment-order.refundAction.refundCreateError.messageRefundQuantityIsZero");break;case"refundExceedsQuantity":a=this.$tc("vrpayment-order.refundAction.refundCreateError.messageRefundQuantityExceedsAvailableBalance");break;case"methodDoesNotSupportRefund":a=this.$tc("vrpayment-order.refundAction.refundCreateError.messagePaymentMethodDoesNotSupportRefund");break;default:a=e.response.data.errors[0].detail}this.createNotificationError({title:t,message:a,autoClose:!1})}catch{this.createNotificationError({title:e.title,message:e.message,autoClose:!1})}finally{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${A.createId()}`)})}})}}});var D=`{% block vrpayment_order_action_refund_partial %}
<sw-modal variant="small"
		  :title="$tc(\`vrpayment-order.modal.title.refund\`)"
		  @modal-close="$emit('modal-close')">

	{% block vrpayment_order_action_refund_amount_partial %}
		<mt-number-field
		 :max="this.$parent.$parent.itemRefundableAmount"
		 :min="0.00"
		 v-model="refundAmount"
		 :label="$tc('vrpayment-order.refund.refundAmount.label')"
		 :suffix="currency">
		</mt-number-field>

		<div>
			{{ $tc('vrpayment-order.refundAction.maxAvailableAmountToRefund') }}:
			<b>{{ this.$parent.$parent.itemRefundableAmount }}</b>
		</div>
	{% endblock %}

	{% block vrpayment_order_action_refund_confirm_button_partial %}
	<template #modal-footer>
		<mt-button variant="primary" @click="createPartialRefund(this.$parent.$parent.currentLineItem)">
			{{ $tc('vrpayment-order.refundAction.confirmButton.text') }}
		</mt-button>
	</template>
	{% endblock %}

	<mt-loader v-if="isLoading"></mt-loader>
</sw-modal>
{% endblock %}
`;var{Component:ye,Mixin:be,Filter:_e,Utils:P}=Shopware;ye.register("vrpayment-order-action-refund-partial",{template:D,inject:["VRPaymentRefundService"],mixins:[be.getByName("notification")],props:{transactionData:{type:Object,required:!0},orderId:{type:String,required:!0}},data(){return{isLoading:!0,currency:this.transactionData.transactions[0].currency,refundAmount:0}},computed:{dateFilter(){return _e.getByName("date")}},created(){this.createdComponent()},methods:{createdComponent(){this.isLoading=!1,this.currency=this.transactionData.transactions[0].currency,this.refundAmount||(this.refundAmount=this.$parent.$parent.itemRefundableAmount)},createPartialRefund(e){this.isLoading=!0,this.VRPaymentRefundService.createPartialRefund(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id,this.refundAmount,e).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.refundAction.successTitle"),message:this.$tc("vrpayment-order.refundAction.successMessage")}),this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${P.createId()}`)})}).catch(t=>{try{var a=t?.response?.data?.errors?.[0]?.title??this.$tc("vrpayment-order.refundAction.refundCreateError.errorTitle"),n;t.response.data==="methodDoesNotSupportRefund"?n=this.$tc("vrpayment-order.refundAction.refundCreateError.messagePaymentMethodDoesNotSupportRefund"):n=t.response.data.errors[0].detail,this.createNotificationError({title:a,message:n,autoClose:!1})}catch{this.createNotificationError({title:t.title,message:t.message,autoClose:!1})}finally{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${P.createId()}`)})}})}},watch:{refundAmount(e){e!==null&&(this.refundAmount=Math.round(e*100)/100)}}});var T=`{% block vrpayment_order_action_refund_by_amount %}
<sw-modal variant="small"
		  :title="$tc(\`vrpayment-order.modal.title.refund\`)"
		  @modal-close="$emit('modal-close')">

	{% block vrpayment_order_action_refund_amount_by_amount %}
		<mt-number-field
		 :max="refundableAmount"
		 :min="0"
		 v-model="refundAmount"
		 :label="$tc('vrpayment-order.refund.refundAmount.label')"
		 :suffix="currency">
		</mt-number-field>
	{% endblock %}

	{% block vrpayment_order_action_refund_confirm_button_by_amount %}
	<template #modal-footer>
		<mt-button variant="primary" @click="refundByAmount()">
			{{ $tc('vrpayment-order.refundAction.confirmButton.text') }}
		</mt-button>
	</template>
	{% endblock %}

	<mt-loader v-if="isLoading"></mt-loader>
</sw-modal>
{% endblock %}
`;var{Component:Ie,Mixin:Ce,Filter:Ee,Utils:N}=Shopware;Ie.register("vrpayment-order-action-refund-by-amount",{template:T,inject:["VRPaymentRefundService"],mixins:[Ce.getByName("notification")],props:{transactionData:{type:Object,required:!0},orderId:{type:String,required:!0}},data(){return{isLoading:!0,currency:this.transactionData.transactions[0].currency,refundAmount:0,refundableAmount:0}},computed:{dateFilter(){return Ee.getByName("date")}},created(){this.createdComponent()},methods:{createdComponent(){this.isLoading=!1,this.currency=this.transactionData.transactions[0].currency,this.refundAmount=Number(this.transactionData.transactions[0].amountIncludingTax),this.refundableAmount=Number(this.transactionData.transactions[0].amountIncludingTax)},refundByAmount(){this.isLoading=!0,this.VRPaymentRefundService.createRefundByAmount(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id,this.refundAmount).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.refundAction.successTitle"),message:this.$tc("vrpayment-order.refundAction.successMessage")}),this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${N.createId()}`)})}).catch(e=>{try{var t=e?.response?.data?.errors?.[0]?.title??this.$tc("vrpayment-order.refundAction.refundCreateError.errorTitle"),a;switch(e.response.data){case"refundAmountZero":a=this.$tc("vrpayment-order.refundAction.refundCreateError.messageRefundAmountIsZero");break;case"refundExceedsAmount":a=this.$tc("vrpayment-order.refundAction.refundCreateError.messageRefundAmountExceedsAvailableBalance");break;case"methodDoesNotSupportRefund":a=this.$tc("vrpayment-order.refundAction.refundCreateError.messagePaymentMethodDoesNotSupportRefund");break;default:a=e.response.data.errors[0].detail}this.createNotificationError({title:t,message:a,autoClose:!1})}catch{this.createNotificationError({title:e.title,message:e.message,autoClose:!1})}finally{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${N.createId()}`)})}})}}});var R=`{% block vrpayment_order_action_void %}
<sw-modal variant="small"
		  :title="$tc(\`vrpayment-order.modal.title.void\`)"
		  @modal-close="$emit('modal-close')">

	{% block vrpayment_order_action_void_amount %}
        {# Review if this v-model:checked="isVoid" needs to change to checked #}
		<mt-checkbox
				:label="$tc('vrpayment-order.voidAction.confirm.message')"
				v-model:checked="isVoid">
        </mt-checkbox>
	{% endblock %}

	{% block vrpayment_order_action_void_confirm_button %}
	<template #modal-footer>
		<mt-button variant="primary"
				   @click="voidPayment">
			{{ $tc('vrpayment-order.refundAction.confirmButton.text') }}
		</mt-button>
	</template>
	{% endblock %}

	<mt-loader v-if="isLoading"></mt-loader>
</sw-modal>
{% endblock %}
`;var{Component:we,Mixin:Ae,Filter:De,Utils:O}=Shopware;we.register("vrpayment-order-action-void",{template:R,inject:["VRPaymentTransactionVoidService"],mixins:[Ae.getByName("notification")],props:{transactionData:{type:Object,required:!0}},data(){return{isLoading:!0,isVoid:!1}},computed:{dateFilter(){return De.getByName("date")},lineItemColumns(){return[{property:"uniqueId",label:this.$tc("vrpayment-order.refund.types.uniqueId"),rawData:!1,allowResize:!0,primary:!0,width:"auto"},{property:"name",label:this.$tc("vrpayment-order.refund.types.name"),rawData:!0,allowResize:!0,sortable:!0,width:"auto"},{property:"quantity",label:this.$tc("vrpayment-order.refund.types.quantity"),rawData:!0,allowResize:!0,width:"auto"},{property:"amountIncludingTax",label:this.$tc("vrpayment-order.refund.types.amountIncludingTax"),rawData:!0,allowResize:!0,inlineEdit:"string",width:"auto"},{property:"type",label:this.$tc("vrpayment-order.refund.types.type"),rawData:!0,allowResize:!0,sortable:!0,width:"auto"},{property:"taxAmount",label:this.$tc("vrpayment-order.refund.types.taxAmount"),rawData:!0,allowResize:!0,width:"auto"}]}},created(){this.createdComponent()},methods:{createdComponent(){this.isLoading=!1,this.currency=this.transactionData.transactions[0].currency,this.refundableAmount=this.transactionData.transactions[0].amountIncludingTax,this.refundAmount=this.transactionData.transactions[0].amountIncludingTax},voidPayment(){this.isVoid&&(this.isLoading=!0,this.VRPaymentTransactionVoidService.createTransactionVoid(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.voidAction.successTitle"),message:this.$tc("vrpayment-order.voidAction.successMessage")}),this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${O.createId()}`)})}).catch(e=>{try{this.createNotificationError({title:e.response.data.errors[0].title,message:e.response.data.errors[0].detail,autoClose:!1})}catch{this.createNotificationError({title:e.title,message:e.message,autoClose:!1})}finally{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${O.createId()}`)})}}))}}});var k=`{% block vrpayment_order_detail %}
<div class="vrpayment-order-detail">
	<div v-if="!isLoading">
		<mt-card :title="$tc('vrpayment-order.paymentDetails.cardTitle')">
			<template #grid>
				{% block vrpayment_order_actions_section %}
				<mt-card-section secondary slim>
					{% block vrpayment_order_transaction_refunds_action_button %}
						<mt-button
								variant="primary"
								size="small"
								:disabled="transaction.state != 'FULFILL' || refundableAmount <= 0"
								@click="spawnModal('refundByAmount')">
							{{ $tc('vrpayment-order.buttons.label.refund') }}
						</mt-button>
					{% endblock %}
					{% block vrpayment_order_transaction_completion_action_button %}
					<mt-button
							variant="primary"
							size="small"
							:disabled="transaction.state != 'AUTHORIZED' || isLoading"
							@click="spawnModal('completion')">
						{{ $tc('vrpayment-order.buttons.label.completion') }}
					</mt-button>
					{% endblock %}
					{% block vrpayment_order_transaction_void_action_button %}
					<mt-button
							variant="primary"
							size="small"
							:disabled="transaction.state != 'AUTHORIZED' || isLoading"
							@click="spawnModal('void')">
						{{ $tc('vrpayment-order.buttons.label.void') }}
					</mt-button>
					{% endblock %}
					{% block vrpayment_order_transaction_download_invoice_action_button %}
					<mt-button
							variant="primary"
							size="small"
							:disabled="transaction.state != 'FULFILL'"
							@click="downloadInvoice()">
						{{ $tc('vrpayment-order.buttons.label.download-invoice') }}
					</mt-button>
					{% endblock %}
					{% block vrpayment_order_transaction_download_packing_slip_action_button %}
					<mt-button
							variant="primary"
							size="small"
							:disabled="transaction.state != 'FULFILL'"
							@click="downloadPackingSlip()">
						{{ $tc('vrpayment-order.buttons.label.download-packing-slip') }}
					</mt-button>
					{% endblock %}
				</mt-card-section>
				{% endblock %}
			</template>
		</mt-card>
		{% block vrpayment_order_transaction_history_card %}
		<mt-card :title="$tc('vrpayment-order.transactionHistory.cardTitle')">
			<template #grid>

				{% block vrpayment_order_transaction_history_grid %}
				<sw-data-grid :dataSource="transactionData.transactions"
							  :columns="relatedResourceColumns"
							  :showActions="true"
							  :showSelection="false">

					<template #actions="{ item }">
						<sw-context-menu-item v-if="item.customerId">{{ $tc('vrpayment-order.transactionHistory.customerId') }}: {{ item.customerId }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.customerName">{{ $tc('vrpayment-order.transactionHistory.customerName') }}: {{ item.customerName }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.creditCardHolder">{{ $tc('vrpayment-order.transactionHistory.creditCardHolder') }}: {{ item.creditCardHolder }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.paymentMethodName">{{ $tc('vrpayment-order.transactionHistory.paymentMethod') }}: {{ item.paymentMethodName }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.brandName">{{ $tc('vrpayment-order.transactionHistory.paymentMethodBrand') }}: {{ item.brandName }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.pseudoCardNumber">{{ $tc('vrpayment-order.transactionHistory.PseudoCreditCardNumber') }}: {{ item.pseudoCardNumber }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.pseudoCardNumber && item.cardExpireMonth && item.cardExpireYear">{{ $tc('vrpayment-order.transactionHistory.CardExpire') }}: {{ item.cardExpireMonth }} / {{ item.cardExpireYear }}</sw-context-menu-item>
						<sw-context-menu-item v-if="item.payId">PayID: {{ item.payId }}</sw-context-menu-item>
					</template>
				</sw-data-grid>
				{% endblock %}
			</template>

		</mt-card>
		{% endblock %}
		{% block vrpayment_order_transaction_line_items_card %}
        <mt-card :title="$tc('vrpayment-order.lineItem.cardTitle')">
            <template #grid>

                {% block vrpayment_order_transaction_line_items_grid %}
                    <sw-data-grid
                            :dataSource="lineItems"
                            :columns="lineItemColumns"
                            :showActions="true"
                            :showSelection="true"
                            :local-mode="false"
                            :is-record-selectable="isSelectable"
                            @selection-change="onSelectionChanged"
                    >
                    {% block vrpayment_order_transaction_line_items_grid_grid_actions %}
                        <template #actions="{ item }">
                            <sw-context-menu-item
                                    :disabled="transaction.state != 'FULFILL' || item.type === 'DISCOUNT' || item.refundableQuantity != item.quantity || item.refundableAmount == 0 || item.itemRefundedAmount > 0 || item.itemRefundedQuantity > 0"
                                    @click="lineItemRefund(item.uniqueId, item.quantity)">
                                {{ $tc('vrpayment-order.buttons.label.refund-whole-line-item') }}
                            </sw-context-menu-item>

                            <sw-context-menu-item
                                    :disabled="transaction.state != 'FULFILL' || item.type === 'DISCOUNT' || item.refundableQuantity == 0 || item.refundableAmount == 0 || item.itemRefundedAmount > 0"
                                    @click="spawnModal('refund', item.uniqueId, item.refundableQuantity)">
                                {{ $tc('vrpayment-order.buttons.label.refund-line-item-by-quantity') }}
                            </sw-context-menu-item>

                            <sw-context-menu-item
                                    :disabled="transaction.state != 'FULFILL' || item.type === 'DISCOUNT' || item.refundableQuantity == 0 || item.refundableAmount == 0 || item.itemRefundedQuantity > 0"
                                    @click="spawnModal('partialRefund', item.uniqueId, item.refundableQuantity, item.refundableAmount)">
                                {{ $tc('vrpayment-order.buttons.label.refund-line-item-parial') }}
                            </sw-context-menu-item>
                        </template>
                    {% endblock %}
                    {% block vrpayment_order_transaction_line_items_grid_bulk_actions %}
                        <template #bulk>
                            <a
                                    class="link link-danger"
                                    role="link"
                                    tabindex="0"
                                    :disabled="selectedItems.length === 0"
                                    @click="onPerformBulkAction">
                                {{ $tc('vrpayment-order.buttons.label.refund-line-item-selected') }}
                            </a>
                        </template>
                    {% endblock %}

                    </sw-data-grid>
                {% endblock %}
            </template>
        </mt-card>
		{% endblock %}
		{% block vrpayment_order_transaction_refunds_card %}
		<mt-card :title="$tc('vrpayment-order.refund.cardTitle')" v-if="transactionData.refunds.length > 0">
			<template #grid>

				{% block vrpayment_order_transaction_refunds_grid %}
				<sw-data-grid
						:dataSource="transactionData.refunds"
						:columns="refundColumns"
						:showActions="false"
						:showSelection="false">
				</sw-data-grid>
				{% endblock %}
			</template>

		</mt-card>
		{% endblock %}
		{% block vrpayment_order_actions_modal_refund_partial %}
			<vrpayment-order-action-refund-partial
					v-if="modalType === 'partialRefund'"
					:orderId="orderId"
					:transactionData="transactionData"
					:lineItems="lineItems"
					@modal-close="closeModal">
			</vrpayment-order-action-refund-partial>
		{% endblock %}
		{% block vrpayment_order_actions_modal_refund %}
		<vrpayment-order-action-refund
				v-if="modalType === 'refund'"
				:orderId="orderId"
				:transactionData="transactionData"
				:lineItems="lineItems"
				@modal-close="closeModal">
		</vrpayment-order-action-refund>
		{% endblock %}
		{% block vrpayment_order_actions_modal_refund_by_amount %}
			<vrpayment-order-action-refund-by-amount
					v-if="modalType === 'refundByAmount'"
					:orderId="orderId"
					:transactionData="transactionData"
					:lineItems="lineItems"
					@modal-close="closeModal">
			</vrpayment-order-action-refund-by-amount>
		{% endblock %}
		{% block vrpayment_order_actions_modal_completion%}
		<vrpayment-order-action-completion
				v-if="modalType === 'completion'"
				:orderId="orderId"
				:transactionData="transactionData"
				:lineItems="lineItems"
				@modal-close="closeModal">
		</vrpayment-order-action-completion>
		{% endblock %}
		{% block vrpayment_order_actions_modal_void %}
		<vrpayment-order-action-void
				v-if="modalType === 'void'"
				:orderId="orderId"
				:transactionData="transactionData"
				:lineItems="lineItems"
				@modal-close="closeModal">
		</vrpayment-order-action-void>
		{% endblock %}
	</div>
	<mt-loader v-if="isLoading"></mt-loader>
</div>
{% endblock %}
`;var{Component:Te,Mixin:Ne,Filter:Re,Context:Oe,Utils:u}=Shopware,F=Shopware.Data.Criteria;Te.register("vrpayment-order-detail",{template:k,inject:["VRPaymentTransactionService","VRPaymentRefundService","repositoryFactory"],mixins:[Ne.getByName("notification")],data(){return{transactionData:{transactions:[],refunds:[]},transaction:{},lineItems:[],refundableQuantity:0,itemRefundableQuantity:0,isLoading:!0,orderId:"",currency:"",modalType:"",refundAmount:0,refundableAmount:0,itemRefundedAmount:0,itemRefundedQuantity:0,itemRefundableAmount:0,currentLineItem:"",refundLineItemQuantity:[],refundLineItemAmount:[],selectedItems:[]}},metaInfo(){return{title:this.$tc("vrpayment-order.header")}},computed:{dateFilter(){return Re.getByName("date")},relatedResourceColumns(){return[{property:"paymentMethodName",label:this.$tc("vrpayment-order.transactionHistory.types.payment_method"),rawData:!0},{property:"state",label:this.$tc("vrpayment-order.transactionHistory.types.state"),rawData:!0},{property:"currency",label:this.$tc("vrpayment-order.transactionHistory.types.currency"),rawData:!0},{property:"authorized_amount",label:this.$tc("vrpayment-order.transactionHistory.types.authorized_amount"),rawData:!0},{property:"id",label:this.$tc("vrpayment-order.transactionHistory.types.transaction"),rawData:!0},{property:"customerId",label:this.$tc("vrpayment-order.transactionHistory.types.customer"),rawData:!0}]},lineItemColumns(){return[{property:"id",rawData:!0,visible:!1,primary:!0},{property:"uniqueId",label:this.$tc("vrpayment-order.lineItem.types.uniqueId"),rawData:!0,visible:!1,primary:!0},{property:"name",label:this.$tc("vrpayment-order.lineItem.types.name"),rawData:!0},{property:"quantity",label:this.$tc("vrpayment-order.lineItem.types.quantity"),rawData:!0},{property:"amountIncludingTax",label:this.$tc("vrpayment-order.lineItem.types.amountIncludingTax"),rawData:!0},{property:"type",label:this.$tc("vrpayment-order.lineItem.types.type"),rawData:!0},{property:"taxAmount",label:this.$tc("vrpayment-order.lineItem.types.taxAmount"),rawData:!0},{property:"refundableQuantity",rawData:!0,visible:!1}]},refundColumns(){return[{property:"id",label:this.$tc("vrpayment-order.refund.types.id"),rawData:!0,visible:!0,primary:!0},{property:"amount",label:this.$tc("vrpayment-order.refund.types.amount"),rawData:!0},{property:"state",label:this.$tc("vrpayment-order.refund.types.state"),rawData:!0},{property:"createdOn",label:this.$tc("vrpayment-order.refund.types.createdOn"),rawData:!0}]}},watch:{$route(){this.resetDataAttributes(),this.createdComponent()}},created(){this.createdComponent()},methods:{createdComponent(){this.orderId=this.$route.params.id;let e=this.repositoryFactory.create("order"),t=new F(1,1);t.addAssociation("transactions"),t.getAssociation("transactions").addSorting(F.sort("createdAt","DESC")),e.get(this.orderId,Oe.api,t).then(a=>{this.order=a,this.isLoading=!1;var n=0,i=0;let s=a.transactions[0].customFields.vrpayment_transaction_id;this.VRPaymentTransactionService.getTransactionData(a.salesChannelId,s).then(o=>{this.currency=o.transactions[0].currency,o.transactions[0].authorized_amount=u.format.currency(o.transactions[0].authorizationAmount,this.currency),o.refunds.forEach(r=>{i=parseFloat(parseFloat(i)+parseFloat(r.amount)),r.amount=u.format.currency(r.amount,this.currency),r.reductions.forEach(d=>{d.quantityReduction>0&&(this.refundLineItemQuantity[d.lineItemUniqueId]===void 0?this.refundLineItemQuantity[d.lineItemUniqueId]=d.quantityReduction:this.refundLineItemQuantity[d.lineItemUniqueId]+=d.quantityReduction),d.unitPriceReduction>0&&(this.refundLineItemAmount[d.lineItemUniqueId]===void 0?this.refundLineItemAmount[d.lineItemUniqueId]=d.unitPriceReduction:this.refundLineItemAmount[d.lineItemUniqueId]+=d.unitPriceReduction)})}),o.transactions[0].lineItems.forEach(r=>{r.id||(r.id=r.uniqueId),r.itemRefundedAmount=parseFloat(this.refundLineItemAmount[r.uniqueId]||0)*parseInt(r.quantity),r.amountIncludingTax=parseFloat(r.amountIncludingTax)||0,r.itemRefundedQuantity=parseInt(this.refundLineItemQuantity[r.uniqueId])||0,r.refundableAmount=parseFloat((r.amountIncludingTax-r.itemRefundedAmount).toFixed(2)),r.amountIncludingTax=u.format.currency(r.amountIncludingTax,this.currency),r.taxAmount=u.format.currency(r.taxAmount,this.currency),n=parseFloat(parseFloat(n)+parseFloat(r.unitPriceIncludingTax*r.quantity)),r.refundableQuantity=parseInt(parseInt(r.quantity)-parseInt(this.refundLineItemQuantity[r.uniqueId]||0))}),this.lineItems=o.transactions[0].lineItems,this.transactionData=o,this.transaction=this.transactionData.transactions[0],this.refundAmount=Number(this.transactionData.transactions[0].amountIncludingTax),this.refundableAmount=parseFloat(parseFloat(n)-parseFloat(i))}).catch(o=>{try{this.createNotificationError({title:this.$tc("vrpayment-order.paymentDetails.error.title"),message:o.message,autoClose:!1})}catch{this.createNotificationError({title:this.$tc("vrpayment-order.paymentDetails.error.title"),message:o.message,autoClose:!1})}finally{this.isLoading=!1}})})},downloadPackingSlip(){this.saveDocument(this.VRPaymentTransactionService.getPackingSlip(this.transaction.metaData.salesChannelId,this.transaction.id))},downloadInvoice(){this.saveDocument(this.VRPaymentTransactionService.getInvoiceDocument(this.transaction.metaData.salesChannelId,this.transaction.id))},saveDocument(e){e.then(({blob:t,filename:a})=>{let n=window.URL.createObjectURL(t),i=document.createElement("a");i.href=n,i.download=a,document.body.appendChild(i),i.click(),document.body.removeChild(i),window.URL.revokeObjectURL(n)}).catch(t=>{this.createNotificationError({title:this.$tc("vrpayment-order.paymentDetails.error.title"),message:t.message,autoClose:!1})})},resetDataAttributes(){this.transactionData={transactions:[],refunds:[]},this.lineItems=[],this.refundLineItemQuantity=[],this.refundLineItemAmount=[],this.isLoading=!0},spawnModal(e,t,a,n){this.modalType=e,this.currentLineItem=t,this.itemRefundableQuantity=a,this.itemRefundableAmount=isNaN(n)?0:Math.round(n*100)/100},closeModal(){this.modalType=""},lineItemRefund(e,t){this.isLoading=!0,this.VRPaymentRefundService.createRefund(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id,t,e).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.refundAction.successTitle"),message:this.$tc("vrpayment-order.refundAction.successMessage")}),this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${u.createId()}`)})}).catch(a=>{try{var n=a?.response?.data?.errors?.[0]?.title??this.$tc("vrpayment-order.refundAction.refundCreateError.errorTitle"),i;a.response.data==="methodDoesNotSupportRefund"?i=this.$tc("vrpayment-order.refundAction.refundCreateError.messagePaymentMethodDoesNotSupportRefund"):i=a.response.data.errors[0].detail,this.createNotificationError({title:n,message:i,autoClose:!1})}catch{this.createNotificationError({title:a.title,message:a.response.data,autoClose:!1})}finally{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${u.createId()}`)})}})},isSelectable(e){return e.refundableQuantity>0&&e.refundableAmount>0&&e.itemRefundedAmount==0&&e.itemRefundedQuantity==0},onSelectionChanged(e){this.selectedItems=Object.values(e)},onPerformBulkAction(){this.selectedItems.length&&(this.isLoading=!0,this.$nextTick(()=>{this.selectedItems.reduce((t,a)=>t.then(()=>this.lineItemRefundBulk(a.uniqueId,a.quantity).catch(()=>{})),Promise.resolve()).then(()=>{this.isLoading=!1,this.$emit("modal-close"),this.$nextTick(()=>{this.$router.replace(`${this.$route.path}?hash=${u.createId()}`)})}).catch(t=>{if(t?.response?.data==="methodDoesNotSupportRefund"){this.isLoading=!1;return}this.createNotificationError({title:"Error",message:"Something went wrong with the refunds",autoClose:!1}),this.isLoading=!1})}))},lineItemRefundBulk(e,t){return new Promise((a,n)=>{this.VRPaymentRefundService.createRefund(this.transactionData.transactions[0].metaData.salesChannelId,this.transactionData.transactions[0].id,t,e).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-order.refundAction.successTitle"),message:this.$tc("vrpayment-order.refundAction.successMessage")}),a()}).catch(i=>{try{var s=i?.response?.data?.errors?.[0]?.title??this.$tc("vrpayment-order.refundAction.refundCreateError.errorTitle"),o;i.response.data==="methodDoesNotSupportRefund"?o=this.$tc("vrpayment-order.refundAction.refundCreateError.messagePaymentMethodDoesNotSupportRefund"):o=i.response.data.errors[0].detail,this.createNotificationError({title:s,message:o,autoClose:!1})}catch{this.createNotificationError({title:i.title,message:i.response.data,autoClose:!1})}finally{n(i)}})})}}});var x={"vrpayment-order":{buttons:{label:{completion:"Abschluss","download-invoice":"Rechnung herunterladen","download-packing-slip":"Packzettel herunterladen",refund:"Eine neue R\xFCckerstattung erstellen",void:"Genehmigung annullieren","refund-whole-line-item":"Gesamte Werbebuchung erstatten","refund-line-item-by-quantity":"R\xFCckerstattung nach Menge","refund-line-item-selected":"R\xFCckerstattung ausw\xE4hlen","refund-line-item-parial":"Teilweise R\xFCckerstattung"}},captureAction:{button:{text:"Zahlung erfassen"},currentAmount:"Betrag",isFinal:"Dies ist die endg\xFCltige Verbuchung",maxAmount:"Maximaler Betrag",successMessage:"Ihre Verbuchung war erfolgreich",successTitle:"Erfolg"},general:{title:"Bestellungen"},header:"VRPayment Payment",lineItem:{cardTitle:"Einzelposten",types:{amountIncludingTax:"Betrag",name:"Name",quantity:"Anzahl",taxAmount:"Steuern",type:"Typ",uniqueId:"Eindeutige ID"}},modal:{title:{capture:"Erfassen",refund:"Neue Gutschrift",void:"Autorisierung aufheben"}},paymentDetails:{cardTitle:"Zahlung",error:{title:"Fehler beim Abrufen von Zahlungsdetails von VRPayment"}},refund:{cardTitle:"Gutschriften",refundAmount:{label:"Gutschriftsbetrag"},refundQuantity:{label:"Refund Menge"},types:{amount:"Betrag",createdOn:"Erstellt am",id:"ID",state:"Staat"}},refundAction:{confirmButton:{text:"Ausf\xFChren"},refundAmount:{label:"Betrag",placeholder:"Einen Betrag eingeben"},successMessage:"Ihre R\xFCckerstattung war erfolgreich",successTitle:"Erfolg",maxAvailableItemsToRefund:"Maximal Verf\xFCgbare Artikel zum Erstatten",maxAvailableAmountToRefund:"Maximal verf\xFCgbarer Erstattungsbetrag",refundCreateError:{errorTitle:"Fehler beim Erstellen der R\xFCckerstattung.",messageRefundAmountExceedsAvailableBalance:"Der R\xFCckerstattungsbetrag \xFCbersteigt das verf\xFCgbare Guthaben.",messageRefundAmountIsZero:"Der R\xFCckerstattungsbetrag muss gr\xF6\xDFer als 0 sein.",messageRefundQuantityExceedsAvailableBalance:"R\xFCckerstattung nach Menge \xFCberschreitet die maximal verf\xFCgbare Anzahl an Artikeln zur R\xFCckerstattung.",messageRefundQuantityIsZero:"R\xFCckerstattung nach Menge muss gr\xF6\xDFer als 0 sein.",messagePaymentMethodDoesNotSupportRefund:"Die Zahlungsmethode unterst\xFCtzt keine Online-R\xFCckerstattungen."}},transactionHistory:{cardTitle:"Einzelheiten",types:{authorized_amount:"Autorisierter Betrag",currency:"W\xE4hrung",customer:"Kunde",payment_method:"Zahlungsweise",state:"Staat",transaction:"Transaktion"},customerId:"Customer ID",customerName:"Customer Name",creditCardHolder:"Kreditkarteninhaber",paymentMethod:"Zahlungsart",paymentMethodBrand:"Marke der Zahlungsmethode",PseudoCreditCardNumber:"Pseudo-Kreditkartennummer",CardExpire:"Karte verf\xE4llt"},voidAction:{confirm:{button:{cancel:"Nein",confirm:"Autorisierung aufheben"},message:"Wollen Sie diese Zahlung wirklich stornieren?"},successMessage:"Die Zahlung wurde erfolgreich annulliert",successTitle:"Erfolg"}}};var $={"vrpayment-order":{buttons:{label:{completion:"Complete","download-invoice":"Download Invoice","download-packing-slip":"Download Packing Slip",refund:"Create a new refund",void:"Cancel authorization","refund-whole-line-item":"Refund whole line item","refund-line-item-by-quantity":"Refund by quantity","refund-line-item-selected":"Refund selected","refund-line-item-parial":"Partial refund"}},captureAction:{button:{text:"Capture payment"},currentAmount:"Amount",isFinal:"This is final capture",maxAmount:"Maximum amount",successMessage:"Your capture was successful.",successTitle:"Success"},general:{title:"Orders"},header:"VRPayment Payment",lineItem:{cardTitle:"Line Items",types:{amountIncludingTax:"Amount",name:"Name",quantity:"Quantity",taxAmount:"Taxes",type:"Type",uniqueId:"Unique ID"}},modal:{title:{capture:"Capture",refund:"New refund",void:"Cancel authorization"}},paymentDetails:{cardTitle:"Payment",error:{title:"Error fetching payment details from VRPayment"}},refund:{cardTitle:"Refunds",refundAmount:{label:"Refund Amount"},refundQuantity:{label:"Refund Quantity"},types:{amount:"Amount",createdOn:"Created On",id:"ID",state:"State"}},refundAction:{confirmButton:{text:"Execute"},refundAmount:{label:"Amount",placeholder:"Enter a amount"},successMessage:"Your refund was successful.",successTitle:"Success",maxAvailableItemsToRefund:"Maximum available items to refund",maxAvailableAmountToRefund:"Maximum available amount to refund",refundCreateError:{errorTitle:"Error while creating the refund.",messageRefundAmountExceedsAvailableBalance:"Refund amount exceeds available balance.",messageRefundAmountIsZero:"Refund amount must be greater than 0.",messageRefundQuantityExceedsAvailableBalance:"Refund by quantity exceeds maximum available items to refund.",messageRefundQuantityIsZero:"Refund by quantity must be greater than 0.",messagePaymentMethodDoesNotSupportRefund:"Payment method does not support online refunds."}},transactionHistory:{cardTitle:"Details",types:{authorized_amount:"Authorized Amount",currency:"Currency",customer:"Customer",payment_method:"Payment Method",state:"State",transaction:"Transaction"},customerId:"Customer ID",customerName:"Customer Name",creditCardHolder:"Credit Card Holder",paymentMethod:"Payment Method",paymentMethodBrand:"Payment Method Brand",PseudoCreditCardNumber:"Pseudo Credit Card Number",CardExpire:"Card Expire"},voidAction:{confirm:{button:{cancel:"No",confirm:"Cancel authorization"},message:"Do you really want to cancel this payment?"},successMessage:"The payment was successfully voided.",successTitle:"Success"}}};var L={"vrpayment-order":{buttons:{label:{completion:"Termin\xE9e","download-invoice":"T\xE9l\xE9charger la facture","download-packing-slip":"T\xE9l\xE9charger le bordereau d'exp\xE9dition",refund:"Cr\xE9er un nouveau remboursement",void:"Annulez l'autorisation","refund-whole-line-item":"Remboursement de la ligne enti\xE8re","refund-line-item-by-quantity":"Remboursement par quantit\xE9","refund-line-item-selected":"Rembourser s\xE9lectionn\xE9s","refund-line-item-parial":"Remboursement partiel"}},captureAction:{button:{text:"Capture du paiement"},currentAmount:"Montant",isFinal:"C'est la capture finale",maxAmount:"Montant maximal",successMessage:"Votre capture a \xE9t\xE9 r\xE9ussie.",successTitle:"Succ\xE8s"},general:{title:"Commandes"},header:"VRPayment Paiement",lineItem:{cardTitle:"Articles de ligne",types:{amountIncludingTax:"Montant",name:"Nom",quantity:"Quantit\xE9",taxAmount:"Taxes",type:"Type",uniqueId:"ID unique"}},modal:{title:{capture:"Capture",refund:"Nouveau remboursement",void:"Annulez l'autorisation"}},paymentDetails:{cardTitle:"Paiement",error:{title:"Erreur dans la r\xE9cup\xE9ration des d\xE9tails du paiement \xE0 partir de VRPayment"}},refund:{cardTitle:"Remboursements",refundAmount:{label:"Montant du remboursement"},refundQuantity:{label:"Quantit\xE9 \xE0 rembourser"},types:{amount:"Montant",createdOn:"Cr\xE9\xE9 le",id:"ID",state:"\xC9tat"}},refundAction:{confirmButton:{text:"Ex\xE9cutez"},refundAmount:{label:"Montant",placeholder:"Entrez un montant"},successMessage:"Votre remboursement a \xE9t\xE9 effectu\xE9 avec succ\xE8s.",successTitle:"Succ\xE8s",maxAvailableItemsToRefund:"Nombre maximum d'articles disponibles pour le remboursement",maxAvailableAmountToRefund:"Montant maximal disponible pour le remboursement",refundCreateError:{errorTitle:"Erreur lors de la cr\xE9ation du remboursement.",messageRefundAmountExceedsAvailableBalance:"Le montant du remboursement d\xE9passe le solde disponible.",messageRefundAmountIsZero:"Le montant du remboursement doit \xEAtre sup\xE9rieur \xE0 0.",messageRefundQuantityExceedsAvailableBalance:"Le remboursement par quantit\xE9 d\xE9passe le nombre maximal d\u2019articles remboursables.",messageRefundQuantityIsZero:"Le remboursement par quantit\xE9 doit \xEAtre sup\xE9rieur \xE0 0.",messagePaymentMethodDoesNotSupportRefund:"Le mode de paiement ne prend pas en charge les remboursements en ligne."}},transactionHistory:{cardTitle:"D\xE9tails",types:{authorized_amount:"Montant autoris\xE9",currency:"Monnaie",customer:"Client",payment_method:"Mode de paiement",state:"\xC9tat",transaction:"Transaction"},customerId:"Customer ID",customerName:"Customer Name",creditCardHolder:"Titulaire de la carte de cr\xE9dit",paymentMethod:"Mode de paiement",paymentMethodBrand:"Marque du mode de paiement",PseudoCreditCardNumber:"Pseudo num\xE9ro de carte de cr\xE9dit",CardExpire:"La carte expire"},voidAction:{confirm:{button:{cancel:"Non",confirm:"Annulez l'autorisation"},message:"Voulez-vous vraiment annuler ce paiement?"},successMessage:"Le paiement a \xE9t\xE9 annul\xE9 avec succ\xE8s.",successTitle:"Succ\xE8s"}}};var V={"vrpayment-order":{buttons:{label:{completion:"Completato","download-invoice":"Scarica fattura","download-packing-slip":"Scarica distinta di imballaggio",refund:"Crea un nuovo rimborso",void:"Annulla autorizzazione","refund-whole-line-item":"Rimborso intera riga","refund-line-item-by-quantity":"Rimborso per quantit\xE0","refund-line-item-selected":"Rimborso selezionati","refund-line-item-parial":"Rimborso parziale"}},captureAction:{button:{text:"Cattura pagamento"},currentAmount:"Importo",isFinal:"Questa \xE8 la cattura finale",maxAmount:"Importo massimo",successMessage:"La tua cattura ha avuto successo.",successTitle:"Successo"},general:{title:"Ordini"},header:"Pagamento VRPayment",lineItem:{cardTitle:"Articoli di linea",types:{amountIncludingTax:"Importo",name:"Nome",quantity:"Quantit\xE0",taxAmount:"Tasse",type:"Tipo",uniqueId:"ID unico"}},modal:{title:{capture:"Cattura",refund:"Nuovo rimborso",void:"Annulla autorizzazione"}},paymentDetails:{cardTitle:"Pagamento",error:{title:"Errore nel recupero dei dettagli del pagamento da VRPayment"}},refund:{cardTitle:"Rimborsi",refundAmount:{label:"Importo del rimborso"},refundQuantity:{label:"Quantit\xE0 di rimborso"},types:{amount:"Importo",createdOn:"Creato il",id:"ID",state:"Stato"}},refundAction:{confirmButton:{text:"Esegui"},refundAmount:{label:"Importo",placeholder:"Inserisci un importo"},successMessage:"Il tuo rimborso \xE8 andato a buon fine.",successTitle:"Successo",maxAvailableItemsToRefund:"Numero massimo di articoli disponibili da rimborsare",maxAvailableAmountToRefund:"Importo massimo disponibile per il rimborso",refundCreateError:{errorTitle:"Errore durante la creazione del rimborso.",messageRefundAmountExceedsAvailableBalance:"LL'importo del rimborso supera il saldo disponibile.",messageRefundAmountIsZero:"L'importo del rimborso deve essere superiore a 0.",messageRefundQuantityExceedsAvailableBalance:"Il rimborso per quantit\xE0 supera il numero massimo di articoli rimborsabili.",messageRefundQuantityIsZero:"Il rimborso per quantit\xE0 deve essere maggiore di 0.",messagePaymentMethodDoesNotSupportRefund:"Il metodo di pagamento non supporta i rimborsi online."}},transactionHistory:{cardTitle:"Dettagli",types:{authorized_amount:"Importo autorizzato",currency:"Valuta",customer:"Cliente",payment_method:"Metodo di pagamento",state:"Stato",transaction:"Transazione"},customerId:"Customer ID",customerName:"Customer Name",creditCardHolder:"Proprietario della carta di credito",paymentMethod:"Metodo di pagamento",paymentMethodBrand:"Metodo di pagamento Marca",PseudoCreditCardNumber:"Numero di carta di credito pseudo",CardExpire:"La carta scade"},voidAction:{confirm:{button:{cancel:"No",confirm:"Annulla autorizzazione"},message:"Vuoi davvero annullare questo pagamento?"},successMessage:"Il pagamento \xE8 stato annullato con successo.",successTitle:"Successo"}}};var{Module:Le}=Shopware;Le.register("vrpayment-order",{type:"plugin",name:"VRPayment",title:"vrpayment-order.general.title",description:"vrpayment-order.general.descriptionTextModule",version:"1.0.1",targetVersion:"1.0.1",color:"#2b52ff",snippets:{"de-DE":x,"en-GB":$,"fr-FR":L,"it-IT":V},routeMiddleware(e,t){t.name==="sw.order.detail"&&t.children.push({component:"vrpayment-order-detail",name:"vrpayment.order.detail",isChildren:!0,path:"/sw/order/vrpayment/detail/:id"}),e(t)}});Shopware.Service("privileges").addPrivilegeMappingEntry({category:"permissions",parent:"vrpayment",key:"vrpayment",roles:{viewer:{privileges:["sales_channel:read","sales_channel_payment_method:read","system_config:read"],dependencies:[]},editor:{privileges:["sales_channel:update","sales_channel_payment_method:create","sales_channel_payment_method:update","system_config:update","system_config:create","system_config:delete"],dependencies:["vrpayment.viewer"]}}});Shopware.Service("privileges").addPrivilegeMappingEntry({category:"permissions",parent:null,key:"sales_channel",roles:{viewer:{privileges:["sales_channel_payment_method:read"]},editor:{privileges:["payment_method:update"]},creator:{privileges:["payment_method:create","shipping_method:create","delivery_time:create"]},deleter:{privileges:["payment_method:delete"]}}});var M=`{% block vrpayment_settings %}
    <sw-page class="vrpayment-settings">

        {% block vrpayment_settings_header %}
            <template #smart-bar-header>
                <h2>
                    {{ $tc('sw-settings.index.title') }}
                    <mt-icon name="small-arrow-medium-right" size="16px"></mt-icon>
                    {{ $tc('vrpayment-settings.header') }}
                </h2>
            </template>
        {% endblock %}

        {% block vrpayment_settings_actions %}
            <template #smart-bar-actions>
                {% block vrpayment_settings_actions_save %}
                    <mt-button
                            v-model:value="isSaveSuccessful"
                            class="sw-settings-login-registration__save-action"
                            variant="primary"
                            :isLoading="isLoading"
                            :disabled="isLoading"
                            @click="onSave">
                        {{ $tc('vrpayment-settings.settingForm.save') }}
                    </mt-button>
                {% endblock %}
            </template>
        {% endblock %}

        {% block vrpayment_settings_content %}
            <template #content>

                {% block vrpayment_settings_content_card %}
                    <mt-card-view>

                        {% block vrpayment_settings_content_card_channel_config %}
                            <sw-sales-channel-config v-model:value="config"
                                                        v-model:selectedSalesChannelId="selectedSalesChannelId"
                                                        ref="configComponent"
                                                        :domain="CONFIG_DOMAIN">

                                {% block vrpayment_settings_content_card_channel_config_sales_channel %}
                                    <template #select="{ onInput, selectedSalesChannelId, salesChannel }">

                                        {% block vrpayment_settings_content_card_channel_config_sales_channel_card %}
                                            <mt-card title="Sales Channel Switch">

                                                {% block vrpayment_settings_content_card_channel_config_sales_channel_card_title %}
                                                <sw-sales-channel-switch
                                                                ref="channelSwitch"
                                                                @change-sales-channel-id="onSalesChannelSwitchChange($event, onInput)">
                                                </sw-sales-channel-switch>
                                                {% endblock %}
                                                {% block vrpayment_settings_content_card_channel_config_sales_channel_card_footer %}
                                                    <template #footer>

                                                        {% block vrpayment_settings_content_card_channel_config_sales_channel_card_footer_container %}
                                                            <sw-container columns="2fr 1fr" gap="0px 30px">

                                                                {% block vrpayment_settings_content_card_channel_config_sales_channel_card_footer_container_text %}
                                                                    <p>{{ $tc('vrpayment-settings.salesChannelCard.button.description') }}</p>
                                                                {% endblock %}

                                                                {% block vrpayment_settings_content_card_channel_config_sales_channel_card_footer_container_button %}
                                                                    <sw-button
                                                                            variant="primary"
                                                                            v-model:value="isSetDefaultPaymentSuccessful"
                                                                            :isLoading="isSettingDefaultPaymentMethods"
                                                                            @click="onSetPaymentMethodDefault">
                                                                        {{ $tc('vrpayment-settings.salesChannelCard.button.label') }}
                                                                    </sw-button>
                                                                {% endblock %}
                                                            </sw-container>
                                                        {% endblock %}
                                                    </template>
                                                {% endblock %}
                                            </mt-card>
                                        {% endblock %}
                                    </template>
                                {% endblock %}

                                {% block vrpayment_settings_content_card_channel_config_cards %}
                                    <template #content="{ actualConfigData, allConfigs, selectedSalesChannelId }">
                                        <div v-if="actualConfigData">

                                            <sw-vrpayment-credentials
                                                    :actualConfigData="actualConfigData"
                                                    :allConfigs="allConfigs"
                                                    :selectedSalesChannelId="selectedSalesChannelId"
                                                    :spaceIdErrorState="spaceIdErrorState"
                                                    :userIdErrorState="userIdErrorState"
                                                    :applicationKeyErrorState="applicationKeyErrorState"
                                                    :spaceIdFilled="spaceIdFilled"
                                                    :userIdFilled="userIdFilled"
                                                    :applicationKeyFilled="applicationKeyFilled"
                                                    :isLoading="isLoading"
                                                    :isTesting="isTesting"
                                                    @check-api-connection-event="onCheckApiConnection"
                                            ></sw-vrpayment-credentials>

                                            <sw-vrpayment-options
                                                    :actualConfigData="actualConfigData"
                                                    :allConfigs="allConfigs"
                                                    :isLoading="isLoading"
                                                    :selectedSalesChannelId="selectedSalesChannelId"
                                            >
                                            </sw-vrpayment-options>

                                            <sw-vrpayment-storefront-options
                                                    :actualConfigData="actualConfigData"
                                                    :allConfigs="allConfigs"
                                                    :isLoading="isLoading"
                                                    :selectedSalesChannelId="selectedSalesChannelId"
                                            >
                                            </sw-vrpayment-storefront-options>

                                            <sw-vrpayment-advanced-options
                                                    :actualConfigData="actualConfigData"
                                                    :allConfigs="allConfigs"
                                                    :isLoading="isLoading"
                                                    :selectedSalesChannelId="selectedSalesChannelId"
                                            >
                                            </sw-vrpayment-advanced-options>


                                        </div>
                                    </template>
                                {% endblock %}

                            </sw-sales-channel-config>
                        {% endblock %}

                        {% block vrpayment_settings_content_card_loading %}
                            <mt-loader v-if="isLoading"></mt-loader>
                        {% endblock %}
                    </mt-card-view>
                {% endblock %}

            </template>
        {% endblock %}
    </sw-page>
{% endblock %}
`;var c="VRPaymentPayment.config",Me=c+".applicationKey",Be=c+".emailEnabled",Ge=c+".integration",ze=c+".lineItemConsistencyEnabled",qe=c+".spaceId",Ue=c+".spaceViewId",He=c+".storefrontInvoiceDownloadEnabled",Ke=c+".userId",We=c+".storefrontWebhooksUpdateEnabled",Qe=c+".storefrontPaymentsUpdateEnabled",Ye=c+".keepFailedPaymentsOrderOpen",Ze=c+".productCustomFieldsAllowList",je=c+".gdprModeEnabled",Je="8a243080f92e4c719546314b577cf82b",l={CONFIG_DOMAIN:c,CONFIG_APPLICATION_KEY:Me,CONFIG_EMAIL_ENABLED:Be,CONFIG_INTEGRATION:Ge,CONFIG_LINE_ITEM_CONSISTENCY_ENABLED:ze,CONFIG_SPACE_ID:qe,CONFIG_SPACE_VIEW_ID:Ue,CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED:He,CONFIG_USER_ID:Ke,CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED:We,CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED:Qe,CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN:Ye,CONFIG_PRODUCT_CUSTOM_FIELDS_ALLOW_LIST:Ze,CONFIG_GDPR_MODE_ENABLED:je,STOREFRONT_SALES_CHANNEL_TYPE_ID:Je};var{Component:Xe,Mixin:B}=Shopware;Xe.register("vrpayment-settings",{template:M,inject:["acl","VRPaymentConfigurationService","repositoryFactory"],mixins:[B.getByName("notification"),B.getByName("sw-inline-snippet")],data(){return{config:{},isLoading:!1,isTesting:!1,isSaveSuccessful:!1,applicationKeyFilled:!1,applicationKeyErrorState:!1,spaceIdFilled:!1,spaceIdErrorState:!1,userIdFilled:!1,userIdErrorState:!1,isSetDefaultPaymentSuccessful:!1,isSettingDefaultPaymentMethods:!1,selectedSalesChannelId:null,configIntegrationDefaultValue:"payment_page",configEmailEnabledDefaultValue:!0,configLineItemConsistencyEnabledDefaultValue:!0,configStorefrontInvoiceDownloadEnabledEnabledDefaultValue:!0,configStorefrontWebhooksUpdateEnabledDefaultValue:!0,configStorefrontPaymentsUpdateEnabledDefaultValue:!0,configKeepFailedPaymentsOrderOpenDefaultValue:!1,configGdprModeEnabledDefaultValue:!1,...l}},props:{isLoading:{type:Boolean,required:!0}},metaInfo(){return{title:this.$createTitle()}},watch:{config:{handler(e){let t=(this.$refs.configComponent.allConfigs||{}).null||{};this.selectedSalesChannelId===null?(this.applicationKeyFilled=!!this.config[this.CONFIG_APPLICATION_KEY],this.spaceIdFilled=!!this.config[this.CONFIG_SPACE_ID],this.userIdFilled=!!this.config[this.CONFIG_USER_ID],this.CONFIG_INTEGRATION in this.config||(this.config[this.CONFIG_INTEGRATION]=this.configIntegrationDefaultValue),this.CONFIG_EMAIL_ENABLED in this.config||(this.config[this.CONFIG_EMAIL_ENABLED]=this.configEmailEnabledDefaultValue),this.CONFIG_LINE_ITEM_CONSISTENCY_ENABLED in this.config||(this.config[this.CONFIG_LINE_ITEM_CONSISTENCY_ENABLED]=this.configLineItemConsistencyEnabledDefaultValue),this.CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED in this.config||(this.config[this.CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED]=this.configStorefrontInvoiceDownloadEnabledEnabledDefaultValue),this.CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED in this.config||(this.config[this.CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED]=this.configStorefrontWebhooksUpdateEnabledDefaultValue),this.CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED in this.config||(this.config[this.CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED]=this.configStorefrontPaymentsUpdateEnabledDefaultValue),this.CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN in this.config||(this.config[this.CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN]=this.configKeepFailedPaymentsOrderOpenDefaultValue),this.CONFIG_GDPR_MODE_ENABLED in this.config||(this.config[this.CONFIG_GDPR_MODE_ENABLED]=this.configGdprModeEnabledDefaultValue)):(this.applicationKeyFilled=!!this.config[this.CONFIG_APPLICATION_KEY]||!!t[this.CONFIG_APPLICATION_KEY],this.spaceIdFilled=!!this.config[this.CONFIG_SPACE_ID]||!!t[this.CONFIG_SPACE_ID],this.userIdFilled=!!this.config[this.CONFIG_USER_ID]||!!t[this.CONFIG_USER_ID],(!(this.CONFIG_INTEGRATION in this.config)||!(this.CONFIG_INTEGRATION in t))&&(this.config[this.CONFIG_INTEGRATION]=this.configIntegrationDefaultValue),(!(this.CONFIG_EMAIL_ENABLED in this.config)||!(this.CONFIG_EMAIL_ENABLED in t))&&(this.config[this.CONFIG_EMAIL_ENABLED]=this.configEmailEnabledDefaultValue),(!(this.CONFIG_LINE_ITEM_CONSISTENCY_ENABLED in this.config)||!(this.CONFIG_LINE_ITEM_CONSISTENCY_ENABLED in t))&&(this.config[this.CONFIG_LINE_ITEM_CONSISTENCY_ENABLED]=this.configLineItemConsistencyEnabledDefaultValue),(!(this.CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED in this.config)||!(this.CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED in t))&&(this.config[this.CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED]=this.configStorefrontInvoiceDownloadEnabledEnabledDefaultValue),(!(this.CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED in this.config)||!(this.CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED in t))&&(this.config[this.CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED]=this.configStorefrontWebhooksUpdateEnabledDefaultValue),(!(this.CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED in this.config)||!(this.CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED in t))&&(this.config[this.CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED]=this.configStorefrontPaymentsUpdateEnabledDefaultValue),(!(this.CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN in this.config)||!(this.CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN in t))&&(this.config[this.CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN]=this.configKeepFailedPaymentsOrderOpenDefaultValue)),this.$emit("salesChannelChanged"),this.$emit("update:value",e)},deep:!0},selectedSalesChannelId:{handler(e){this.$nextTick(()=>{this.$refs.channelSwitch&&(this.$refs.channelSwitch.salesChannelId=e||"")})}}},methods:{checkTextFieldInheritance(e){return typeof e!="string"?!0:e.length<=0},checkNumberFieldInheritance(e){return typeof e!="number"?!0:e.length<=0},checkBoolFieldInheritance(e){return typeof e!="boolean"},getInheritValue(e){return this.selectedSalesChannelId==null?this.actualConfigData[e]:this.allConfigs.null[e]},async onSave(){if(!(this.spaceIdFilled&&this.userIdFilled&&this.applicationKeyFilled)){this.setErrorStates();return}this.isLoading=!0;let e=await this.validateHeadlessIntegration();if(e==="HEADLESS"){this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.titleError"),message:this.$tc("vrpayment-settings.settingForm.messageHeadlessIntegrationError")}),this.isLoading=!1;return}else if(e==="GLOBAL"){this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.titleError"),message:this.$tc("vrpayment-settings.settingForm.messageGlobalIframeError")}),this.isLoading=!1;return}this.save()},async validateHeadlessIntegration(){let e=this.selectedSalesChannelId;if(this.config[this.CONFIG_INTEGRATION]==="payment_page")return null;let a=this.repositoryFactory.create("sales_channel");try{if(e){if(!((await a.get(e,Shopware.Context.api)).typeId.replace(/-/g,"")===l.STOREFRONT_SALES_CHANNEL_TYPE_ID))return"HEADLESS"}else{let n=new Shopware.Data.Criteria;if(n.addFilter(Shopware.Data.Criteria.not("AND",[Shopware.Data.Criteria.equals("typeId",l.STOREFRONT_SALES_CHANNEL_TYPE_ID)])),n.setLimit(1),(await a.search(n,Shopware.Context.api)).total>0)return"GLOBAL"}return null}catch(n){return console.error(n),null}},save(){this.isLoading=!0,this.$refs.configComponent.save().then(e=>{e&&(this.config=e),this.registerWebHooks(),this.synchronizePaymentMethodConfiguration(),this.installOrderDeliveryStates()}).catch(e=>{console.error("Error:",e),this.isLoading=!1})},registerWebHooks(){if(this.config[this.CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED]===!1)return!1;this.VRPaymentConfigurationService.registerWebHooks(this.selectedSalesChannelId).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-settings.settingForm.titleSuccess"),message:this.$tc("vrpayment-settings.settingForm.messageWebHookUpdated")})}).catch(e=>{this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.titleError"),message:this.$tc("vrpayment-settings.settingForm.messageWebHookError")}),this.isLoading=!1,console.error("Error:",e)})},synchronizePaymentMethodConfiguration(){if(this.config[this.CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED]===!1)return!1;this.VRPaymentConfigurationService.synchronizePaymentMethodConfiguration(this.selectedSalesChannelId).then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-settings.settingForm.titleSuccess"),message:this.$tc("vrpayment-settings.settingForm.messagePaymentMethodConfigurationUpdated")}),this.isLoading=!1}).catch(e=>{this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.titleError"),message:this.$tc("vrpayment-settings.settingForm.messagePaymentMethodConfigurationError")}),this.isLoading=!1,console.error("Error:",e)})},installOrderDeliveryStates(){this.VRPaymentConfigurationService.installOrderDeliveryStates().then(()=>{this.createNotificationSuccess({title:this.$tc("vrpayment-settings.settingForm.titleSuccess"),message:this.$tc("vrpayment-settings.settingForm.messageOrderDeliveryStateUpdated")}),this.isLoading=!1}).catch(()=>{this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.titleError"),message:this.$tc("vrpayment-settings.settingForm.messageOrderDeliveryStateError")}),this.isLoading=!1})},onSetPaymentMethodDefault(){this.isSettingDefaultPaymentMethods=!0,this.VRPaymentConfigurationService.setVRPaymentAsSalesChannelPaymentDefault(this.selectedSalesChannelId).then(()=>{this.isSettingDefaultPaymentMethods=!1,this.isSetDefaultPaymentSuccessful=!0,this.createNotificationSuccess({title:this.$tc("vrpayment-settings.settingForm.titleSuccess"),message:this.$tc("vrpayment-settings.salesChannelCard.messageDefaultPaymentUpdated")})})},setErrorStates(){let e={code:1,detail:this.$tc("vrpayment-settings.messageNotBlank")};this.spaceIdFilled||(this.spaceIdErrorState=e),this.userIdFilled||(this.userIdErrorState=e),this.applicationKeyFilled||(this.applicationKeyErrorState=e)},onCheckApiConnection(e){let{spaceId:t,userId:a,applicationKey:n}=e;this.isTesting=!0,this.VRPaymentConfigurationService.checkApiConnection(t,a,n).then(i=>{i.result===200?this.createNotificationSuccess({title:this.$tc("vrpayment-settings.settingForm.credentials.alert.title"),message:this.$tc("vrpayment-settings.settingForm.credentials.alert.successMessage")}):this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.credentials.alert.title"),message:this.$tc("vrpayment-settings.settingForm.credentials.alert.errorMessage")}),this.isTesting=!1}).catch(()=>{this.createNotificationError({title:this.$tc("vrpayment-settings.settingForm.credentials.alert.title"),message:this.$tc("vrpayment-settings.settingForm.credentials.alert.errorMessage")}),this.isTesting=!1})},onSalesChannelSwitchChange(e,t){this.selectedSalesChannelId=e,typeof t=="function"&&t(e)}}});var G=`{% block vrpayment_settings_content_card_channel_config_credentials %}
	<mt-card
			class="mt-card"
			:title="$tc('vrpayment-settings.settingForm.credentials.cardTitle')"
			v-if="actualConfigData"
	>

		{% block vrpayment_settings_content_card_channel_config_credentials_card_container %}
			<sw-container>

				{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings %}
					<div v-if="actualConfigData" class="vrpayment-settings-credentials-fields">

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_space_id %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_SPACE_ID]"
									:inheritedValue="getInheritedValue(CONFIG_SPACE_ID)"
									@update:value="onSwitchInput">
								<template #content="props">
									<mt-number-field
											:name="CONFIG_SPACE_ID"
											:required="true"
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.credentials.spaceId.label')"
											:helpText="$tc('vrpayment-settings.settingForm.credentials.spaceId.tooltipText')"
											:disabled="!acl.can('vrpayment.editor')"
											:model-value="props.currentValue"
											:error="spaceIdErrorState"
											@update:model-value="props.updateCurrentValue">
									</mt-number-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_user_id %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_USER_ID]"
									:inheritedValue="getInheritedValue(CONFIG_USER_ID)"
									:customInheritationCheckFunction="checkNumberFieldInheritance">
								<template #content="props">
									<mt-number-field
											:name="CONFIG_USER_ID"
											:required="true"
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.credentials.userId.label')"
											:helpText="$tc('vrpayment-settings.settingForm.credentials.userId.tooltipText')"
											:disabled="!acl.can('vrpayment.editor')"
											:model-value="props.currentValue"
											:error="userIdErrorState"
											@update:model-value="props.updateCurrentValue">
									</mt-number-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_application_key %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_APPLICATION_KEY]"
									:inheritedValue="getInheritedValue(CONFIG_APPLICATION_KEY)"
									:customInheritationCheckFunction="checkTextFieldInheritance">
								<template #content="props">
									<mt-password-field
											:name="CONFIG_APPLICATION_KEY"
											:required="true"
											:passwordToggleAble="true"
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.credentials.applicationKey.label')"
											:helpText="$tc('vrpayment-settings.settingForm.credentials.applicationKey.tooltipText')"
											:disabled="!acl.can('vrpayment.editor')"
											:model-value="props.currentValue"
											:error="applicationKeyErrorState"
											@update:model-value="props.updateCurrentValue">
									</mt-password-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}
					</div>
				{% endblock %}

				{% verbatim %}
				<sw-container columns="1fr 1fr" gap="0px 30px">
					<mt-button
							variant="primary"
							:isLoading="isTesting"
							@click="emitCheckApiConnectionEvent">
						{{ $tc('vrpayment-settings.settingForm.credentials.button.label') }}
					</mt-button>
				</sw-container>
				{% endverbatim %}

			</sw-container>
		{% endblock %}
	</mt-card>

{% endblock %}
`;var{Component:tt,Mixin:at}=Shopware;tt.register("sw-vrpayment-credentials",{template:G,name:"VRPaymentCredentials",inject:["acl"],mixins:[at.getByName("notification")],props:{actualConfigData:{type:Object,required:!0},allConfigs:{type:Object,required:!0},selectedSalesChannelId:{type:[String,null],required:!1,default:null},spaceIdFilled:{type:Boolean,required:!0},spaceIdErrorState:{required:!0},userIdFilled:{type:Boolean,required:!0},userIdErrorState:{required:!0},applicationKeyFilled:{type:Boolean,required:!0},applicationKeyErrorState:{required:!0},isLoading:{type:Boolean,required:!0},isTesting:{type:Boolean,required:!1}},data(){return{...l}},computed:{currentConfig(){return this.selectedSalesChannelId&&this.allConfigs[this.selectedSalesChannelId]?this.allConfigs[this.selectedSalesChannelId]:this.allConfigs.null||{}}},methods:{checkTextFieldInheritance(e){return!e||e.length<=0},checkNumberFieldInheritance(e){return e==null||e===""},checkBoolFieldInheritance(e){return typeof e!="boolean"},emitCheckApiConnectionEvent(){let e={spaceId:this.currentConfig[l.CONFIG_SPACE_ID],userId:this.currentConfig[l.CONFIG_USER_ID],applicationKey:this.currentConfig[l.CONFIG_APPLICATION_KEY]};this.$emit("check-api-connection-event",e)},getInheritedValue(e){return this.allConfigs.null?.[e]??null}}});var z=`{% block vrpayment_settings_content_card_channel_config_options %}
	<mt-card class="mt-card"
			 :title="$tc('vrpayment-settings.settingForm.options.cardTitle')">

		{% block vrpayment_settings_content_card_channel_config_credentials_card_container %}
			<sw-container>

				{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings %}
					<div v-if="actualConfigData" class="vrpayment-settings-options-fields">

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_space_view_id %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_SPACE_VIEW_ID]"
									:inheritedValue="selectedSalesChannelId === null ? null : allConfigs['null'][CONFIG_SPACE_VIEW_ID]"
									:customInheritationCheckFunction="checkNumberFieldInheritance">
								<template #content="props">
									<mt-number-field
											:name="CONFIG_SPACE_VIEW_ID"
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.spaceViewId.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.spaceViewId.tooltipText')"
											:disabled="props.isInherited"
											:model-value="props.currentValue"
											@update:model-value="props.updateCurrentValue">
									</mt-number-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_integration %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_INTEGRATION]"
									:inheritedValue="selectedSalesChannelId === null ? null : allConfigs['null'][CONFIG_INTEGRATION]"
									:customInheritationCheckFunction="checkTextFieldInheritance">
								<template #content="props">
									<sw-single-select
											:name="CONFIG_INTEGRATION"
											labelProperty="name"
											valueProperty="id"
											:options="integrationOptions"
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.integration.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.integration.tooltipText')"
											:disabled="props.isInherited"
											:value="props.currentValue"
											@update:value="props.updateCurrentValue">
									</sw-single-select>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_line_item_consistency_enabled %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_LINE_ITEM_CONSISTENCY_ENABLED]"
									:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_LINE_ITEM_CONSISTENCY_ENABLED]"
									:customInheritationCheckFunction="checkBoolFieldInheritance">
								<template #content="props">
									<sw-switch-field
											:name="CONFIG_LINE_ITEM_CONSISTENCY_ENABLED"
											bordered
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.lineItemConsistencyEnabled.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.lineItemConsistencyEnabled.tooltipText')"
											:disabled="props.isInherited"
											:value="props.currentValue"
											@update:value="props.updateCurrentValue">
									</sw-switch-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_email_enabled %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_EMAIL_ENABLED]"
									:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_EMAIL_ENABLED]"
									:customInheritationCheckFunction="checkBoolFieldInheritance">
								<template #content="props">
									<sw-switch-field
											:name="CONFIG_EMAIL_ENABLED"
											bordered
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.emailEnabled.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.emailEnabled.tooltipText')"
											:disabled="props.isInherited"
											:value="props.currentValue"
											@update:value="props.updateCurrentValue">
									</sw-switch-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_order_close_enabled %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN]"
									:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN]"
									:customInheritationCheckFunction="checkBoolFieldInheritance">
								<template #content="props">
									<sw-switch-field
											:name="CONFIG_KEEP_FAILED_PAYMENTS_ORDER_OPEN"
											bordered
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.orderCloseEnabled.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.orderCloseEnabled.tooltipText')"
											:disabled="props.isInherited"
											:value="props.currentValue"
											@update:value="props.updateCurrentValue">
									</sw-switch-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_gdpr_mode_enabled %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_GDPR_MODE_ENABLED]"
									:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_GDPR_MODE_ENABLED]"
									:customInheritationCheckFunction="checkBoolFieldInheritance">
								<template #content="props">
									<sw-switch-field
											:name="CONFIG_GDPR_MODE_ENABLED"
											bordered
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.gdprModeEnabled.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.gdprModeEnabled.tooltipText')"
											:disabled="props.isInherited"
											:value="props.currentValue"
											@update:value="props.updateCurrentValue">
									</sw-switch-field>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}

						{% block vrpayment_settings_content_card_channel_config_credentials_card_container_settings_product_custom_fields_allow_list %}
							<sw-inherit-wrapper
									v-model:value="actualConfigData[CONFIG_PRODUCT_CUSTOM_FIELDS_ALLOW_LIST]"
									:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_PRODUCT_CUSTOM_FIELDS_ALLOW_LIST]"
									:customInheritationCheckFunction="checkMultiSelectFieldInheritance">
								<template #content="props">
									<sw-multi-select
											:name="CONFIG_PRODUCT_CUSTOM_FIELDS_ALLOW_LIST"
											labelProperty="label"
											valueProperty="value"
											:options="productCustomFieldOptions"
											:mapInheritance="props"
											:label="$tc('vrpayment-settings.settingForm.options.productCustomFieldsAllowList.label')"
											:helpText="$tc('vrpayment-settings.settingForm.options.productCustomFieldsAllowList.tooltipText')"
											:disabled="props.isInherited"
											:value="props.currentValue || []"
											@update:value="props.updateCurrentValue">
									</sw-multi-select>
								</template>
							</sw-inherit-wrapper>
						{% endblock %}
					</div>
				{% endblock %}
			</sw-container>
		{% endblock %}
	</mt-card>

{% endblock %}
`;var{Component:it,Mixin:rt,Context:ot}=Shopware,f=Shopware.Data.Criteria;it.register("sw-vrpayment-options",{template:z,name:"VRPaymentOptions",inject:["repositoryFactory"],mixins:[rt.getByName("notification")],props:{actualConfigData:{type:Object,required:!0},allConfigs:{type:Object,required:!0},selectedSalesChannelId:{required:!0},isLoading:{type:Boolean,required:!0}},data(){return{...l,productCustomFields:[]}},created(){this.loadProductCustomFields()},computed:{customFieldRepository(){return this.repositoryFactory.create("custom_field")},productCustomFieldOptions(){let e=Shopware.Store&&Shopware.Store.get?Shopware.Store.get("session"):null,t=e&&e.currentLocale||"en-GB";return this.productCustomFields.map(a=>{let n=a.config&&a.config.label?a.config.label[t]||a.config.label["en-GB"]:null;return{value:a.name,label:n&&n!==a.name?`${n} (${a.name})`:a.name}})},integrationOptions(){return[{id:"payment_page",name:this.$tc("vrpayment-settings.settingForm.options.integration.options.payment_page")},{id:"iframe",name:this.$tc("vrpayment-settings.settingForm.options.integration.options.iframe")}]}},methods:{loadProductCustomFields(){let e=new f(1,500);e.addFilter(f.equals("customFieldSet.relations.entityName","product")),e.addSorting(f.sort("name","ASC")),this.customFieldRepository.search(e,ot.api).then(t=>{this.productCustomFields=t})},checkMultiSelectFieldInheritance(e){return!Array.isArray(e)||e.length<=0},checkTextFieldInheritance(e){return typeof e!="string"?!0:e.length<=0},checkNumberFieldInheritance(e){return typeof e!="number"?!0:e.length<=0},checkBoolFieldInheritance(e){return typeof e!="boolean"}}});var q=`{% block vrpayment_settings_icon %}
    <span class="mt-icon icon--vrpayment-multicolor mt-icon--multicolor" style="width: 16px; height: 16px;">
        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" contentScriptType="text/ecmascript" y="0px" zoomAndPan="magnify" style="enable-background:new 0 0 632.126 170.079;" contentStyleType="text/css" viewBox="0 0 632.126 170.079" preserveAspectRatio="xMidYMid meet" xml:space="preserve" version="1.1">
<style type="text/css" xml:space="preserve">
	.st0{fill:none;}
	.st1{fill:#0066B3;}
	.st2{fill:#FFFFFF;}
	.st3{fill:#FF6600;}
</style>
<g id="Box">
	<rect class="st0" height="170.079" width="632.126"/>
</g>
<g id="Logo">
	<path class="st1" d="M181.838,87.685c0.482,1.499,0.91,2.824,1.285,3.975c0.374,1.152,0.775,2.449,1.204,3.894   c0.428,1.393,0.803,2.663,1.124,3.814c0.321,1.152,0.695,2.423,1.124,3.814c0.428-1.391,0.829-2.69,1.204-3.894   c0.374-1.204,0.735-2.395,1.084-3.573c0.347-1.177,0.709-2.369,1.084-3.573c0.374-1.205,0.775-2.502,1.204-3.894l10.117-31.554   h11.241l-19.35,56.685h-13.971l-19.591-56.685h12.124L181.838,87.685z"/>
	<path class="st1" d="M257.668,113.378h-12.686l-5.46-14.212c-0.857-2.034-1.58-3.693-2.168-4.978   c-0.589-1.285-1.419-2.329-2.489-3.132c-0.429-0.321-0.817-0.548-1.164-0.683c-0.349-0.133-0.737-0.253-1.164-0.361   c-0.536-0.107-1.339-0.173-2.409-0.2c-1.071-0.027-2.302-0.04-3.693-0.04v23.605h-11.482V56.693h17.423   c1.23,0,2.635,0.027,4.215,0.08c1.578,0.054,3.184,0.241,4.818,0.562c1.632,0.321,3.224,0.817,4.777,1.485   c1.552,0.67,2.917,1.62,4.095,2.85c0.374,0.375,0.709,0.791,1.004,1.245c0.293,0.455,0.574,0.897,0.843,1.325   c0.428,0.803,0.763,1.594,1.004,2.368c0.241,0.777,0.414,1.513,0.522,2.208c0.107,0.696,0.173,1.298,0.201,1.806   c0.026,0.509,0.04,0.871,0.04,1.084c0,2.73-0.522,4.978-1.566,6.744c-1.043,1.766-2.262,3.159-3.653,4.175   c-0.268,0.161-0.522,0.321-0.763,0.482c-0.241,0.161-0.576,0.349-1.004,0.562c-0.911,0.429-1.807,0.723-2.69,0.883   c-0.883,0.161-1.78,0.295-2.69,0.402c0.107,0.054,0.374,0.108,0.803,0.16c0.428,0.054,0.856,0.134,1.285,0.241   c0.695,0.268,1.325,0.67,1.887,1.204c0.562,0.536,1.07,1.124,1.525,1.767c0.454,0.642,0.829,1.312,1.124,2.007   c0.294,0.696,0.574,1.312,0.843,1.847L257.668,113.378z M226.275,80.86c0.909,0.054,1.766,0.08,2.569,0.08c0.855,0,1.739,0,2.649,0   c0.695,0,1.458-0.012,2.288-0.04c0.829-0.026,1.659-0.161,2.489-0.401c0.829-0.241,1.632-0.615,2.409-1.124   c0.775-0.508,1.485-1.217,2.127-2.128c0.267-0.428,0.548-1.016,0.843-1.766c0.294-0.749,0.414-1.632,0.361-2.65   c0-0.964-0.134-1.793-0.401-2.489c-0.269-0.695-0.536-1.257-0.803-1.686c-0.696-0.964-1.606-1.686-2.73-2.168   c-1.124-0.482-2.569-0.775-4.336-0.883c-0.429,0-0.777-0.013-1.044-0.04c-0.268-0.026-0.59-0.04-0.964-0.04h-5.46V80.86z"/>
	<path class="st1" d="M295.251,56.693c2.301,0,4.643,0.12,7.026,0.361c2.381,0.241,4.723,1.031,7.025,2.369   c1.124,0.697,2.114,1.433,2.971,2.208c0.856,0.776,1.659,1.754,2.409,2.931c0.695,1.071,1.231,2.115,1.606,3.131   c0.374,1.018,0.642,1.955,0.803,2.81c0.161,0.857,0.254,1.62,0.281,2.288c0.026,0.67,0.04,1.164,0.04,1.485   c0,0.321-0.028,0.963-0.08,1.927c-0.054,0.964-0.281,2.075-0.683,3.332c-0.401,1.258-1.017,2.597-1.847,4.014   c-0.83,1.419-2.021,2.77-3.573,4.055c-0.375,0.268-1.071,0.75-2.087,1.445c-2.195,1.339-4.51,2.182-6.945,2.529   c-2.436,0.349-4.751,0.496-6.945,0.441c-0.75,0-1.513-0.012-2.288-0.04c-0.776-0.026-1.539-0.04-2.288-0.04v21.438h-11.482V56.693   H295.251z M290.514,82.948c0.588,0.054,1.151,0.094,1.686,0.12c0.534,0.028,1.096,0.04,1.686,0.04c0.909,0,1.793-0.026,2.65-0.08   c0.855-0.053,1.712-0.213,2.569-0.482c1.552-0.428,2.917-1.176,4.095-2.248c1.498-1.659,2.248-3.72,2.248-6.182   c0-1.552-0.375-3.064-1.124-4.537c-0.75-1.471-2.088-2.582-4.015-3.332c-0.75-0.267-1.62-0.482-2.61-0.642   c-0.991-0.16-2.316-0.241-3.974-0.241c-0.536,0-1.058,0.014-1.566,0.04c-0.51,0.027-1.058,0.04-1.646,0.04V82.948z"/>
	<path class="st1" d="M343.602,113.378v-6.182c-0.321,0.59-0.817,1.298-1.485,2.128c-0.67,0.83-1.7,1.674-3.091,2.529   c-1.553,0.911-3.119,1.513-4.697,1.807c-1.58,0.294-3.145,0.442-4.697,0.442c-2.89,0-5.259-0.429-7.106-1.285   c-1.847-0.855-3.306-1.939-4.376-3.252c-1.071-1.311-1.794-2.716-2.168-4.215c-0.375-1.498-0.562-2.891-0.562-4.175   c0.053-2.248,0.468-4.107,1.244-5.58c0.775-1.472,1.699-2.662,2.77-3.573c1.712-1.552,4.014-2.702,6.905-3.452   c2.891-0.749,6.423-1.15,10.598-1.204h0.482c1.07,0,2.02,0.014,2.85,0.04c0.829,0.028,1.779,0.094,2.85,0.201   c-0.108-0.964-0.214-1.993-0.321-3.091c-0.107-1.096-0.507-2.127-1.202-3.091c-0.642-0.91-1.497-1.632-2.565-2.168   c-1.069-0.534-2.51-0.855-4.327-0.964h-1.043c-2.031,0.054-3.755,0.295-5.17,0.723c-1.416,0.429-2.552,0.83-3.406,1.204   c-0.428,0.215-0.988,0.496-1.683,0.843c-0.695,0.349-1.549,0.923-2.564,1.726l-0.321-9.475c0.856-0.321,1.75-0.642,2.686-0.963   c0.936-0.321,1.965-0.615,3.087-0.883c1.123-0.267,2.392-0.494,3.81-0.682c1.416-0.187,3.007-0.281,4.771-0.281   c1.016,0,2.112,0.028,3.288,0.08c1.177,0.054,2.34,0.228,3.489,0.522c1.149,0.295,2.298,0.71,3.448,1.244   c1.149,0.536,2.232,1.232,3.248,2.088c0.535,0.482,1.163,1.152,1.886,2.007c0.721,0.857,1.296,1.955,1.724,3.292   c0.535,1.393,0.842,3.051,0.922,4.978c0.08,1.927,0.121,3.587,0.121,4.978v9.956c0,2.517,0.026,4.805,0.08,6.865   c0.053,2.061,0.133,4.35,0.241,6.865H343.602z M343.361,94.349c-0.692-0.053-1.372-0.093-2.037-0.12   c-0.666-0.026-1.372-0.04-2.118-0.04c-2.878,0-5.355,0.281-7.432,0.843c-2.078,0.562-3.569,1.646-4.474,3.252   c-0.427,0.803-0.64,1.714-0.64,2.73c0,0.59,0.107,1.218,0.32,1.887c0.213,0.67,0.572,1.298,1.079,1.887   c0.506,0.59,1.172,1.071,1.997,1.445c0.826,0.375,1.877,0.562,3.156,0.562c0.638,0,1.45-0.12,2.436-0.362   c0.985-0.241,1.984-0.695,2.996-1.365c1.011-0.669,1.931-1.606,2.756-2.81c0.826-1.205,1.399-2.77,1.719-4.697   c0.107-0.588,0.173-1.257,0.201-2.007C343.347,94.805,343.361,94.403,343.361,94.349z"/>
	<path class="st1" d="M370.828,90.415c0.374,1.285,0.735,2.503,1.084,3.653c0.348,1.152,0.683,2.288,1.004,3.412   c0.321,1.124,0.643,2.262,0.964,3.412c0.321,1.152,0.669,2.368,1.044,3.653c0.588-2.409,1.177-4.576,1.766-6.503   c0.588-1.927,1.257-4.067,2.007-6.423l6.423-20.313h11.08l-16.058,43.116c-1.071,2.943-2.061,5.406-2.971,7.387   c-0.91,1.98-1.954,3.586-3.131,4.817c-0.642,0.749-1.272,1.351-1.887,1.807c-0.616,0.454-1.031,0.735-1.245,0.843   c-1.393,0.803-2.824,1.351-4.296,1.646c-1.473,0.294-2.878,0.442-4.215,0.442c-0.911,0-1.887-0.068-2.931-0.202   c-1.044-0.137-2.477-0.42-4.296-0.852l0.803-8.26c0.909,0.267,1.686,0.468,2.328,0.602c0.642,0.133,1.391,0.201,2.248,0.201   c1.498,0,2.742-0.267,3.733-0.801c0.99-0.535,1.793-1.19,2.409-1.964c0.615-0.777,1.096-1.564,1.445-2.365   c0.347-0.803,0.602-1.471,0.763-2.005l-16.379-44.412h11.883L370.828,90.415z"/>
	<path class="st1" d="M461.368,113.378h-10.839V91.78c0-2.622-0.108-4.817-0.321-6.584c-0.215-1.766-0.991-3.184-2.329-4.255   c-0.857-0.588-1.674-0.936-2.449-1.044c-0.776-0.107-1.272-0.161-1.485-0.161c-1.124,0-2.061,0.188-2.811,0.562   c-0.75,0.375-1.339,0.75-1.766,1.124c-0.911,0.803-1.62,1.766-2.128,2.89c-0.509,1.124-0.883,2.276-1.124,3.453   c-0.241,1.178-0.389,2.342-0.442,3.493c-0.054,1.152-0.08,2.155-0.08,3.011c-0.054,0.536-0.08,1.018-0.08,1.445   c0,0.429,0,0.937,0,1.526v16.138h-10.839V89.451c0-0.588-0.014-1.271-0.04-2.048c-0.027-0.775-0.12-1.551-0.281-2.328   c-0.161-0.775-0.415-1.526-0.763-2.248c-0.349-0.723-0.87-1.378-1.565-1.967c-0.751-0.642-1.513-1.016-2.289-1.124   c-0.776-0.107-1.272-0.16-1.485-0.16c-0.321,0-0.937,0.094-1.847,0.281c-0.911,0.188-1.847,0.656-2.81,1.405   c-1.553,1.232-2.597,2.798-3.132,4.697c-0.535,1.901-0.803,4.376-0.803,7.427v19.993h-10.919V79.174   c-0.054-1.445-0.094-2.756-0.121-3.934c-0.028-1.177-0.068-2.489-0.121-3.934h10.438v6.423c0.642-0.91,1.164-1.592,1.565-2.047   c0.402-0.454,0.816-0.87,1.245-1.245c1.07-0.963,2.168-1.699,3.292-2.208c1.124-0.508,2.18-0.883,3.171-1.124   c0.99-0.241,1.847-0.388,2.569-0.442c0.723-0.053,1.217-0.08,1.485-0.08c0.856,0,1.739,0.08,2.65,0.241   c0.909,0.16,1.833,0.441,2.77,0.843c0.936,0.401,1.833,0.937,2.69,1.606c0.856,0.67,1.659,1.539,2.409,2.609   c0.321,0.536,0.562,0.977,0.723,1.325c0.161,0.349,0.374,0.791,0.642,1.325c0.482-0.803,0.91-1.431,1.285-1.887   c0.374-0.454,0.723-0.843,1.044-1.164c1.124-1.285,2.328-2.248,3.613-2.891c1.285-0.642,2.475-1.11,3.573-1.405   c1.096-0.294,2.06-0.454,2.89-0.482c0.829-0.026,1.378-0.04,1.646-0.04c0.321,0,0.91,0.028,1.766,0.08   c0.856,0.054,1.833,0.281,2.931,0.682c1.096,0.402,2.221,1.058,3.372,1.967c1.151,0.911,2.181,2.195,3.091,3.854   c0.963,1.874,1.538,3.693,1.726,5.46c0.187,1.767,0.281,3.561,0.281,5.38V113.378z"/>
	<path class="st1" d="M475.684,96.116c0.053,0.108,0.187,0.63,0.401,1.565c0.213,0.937,0.588,1.807,1.124,2.61   c0.695,1.178,1.512,2.128,2.449,2.85c0.936,0.723,1.899,1.285,2.891,1.686c0.99,0.401,1.993,0.682,3.011,0.843   c1.017,0.161,1.98,0.241,2.891,0.241c1.606,0,3.252-0.187,4.938-0.562c1.686-0.374,3.332-0.963,4.938-1.767   c0.642-0.267,1.297-0.615,1.967-1.044c0.669-0.428,1.084-0.695,1.244-0.803l0.161,9.394c-1.606,0.696-3.546,1.392-5.821,2.087   c-2.276,0.695-5.179,1.044-8.711,1.044c-0.321,0-0.803,0-1.445,0c-0.642,0-1.379-0.04-2.208-0.12   c-0.831-0.08-1.754-0.228-2.77-0.441c-1.017-0.214-2.035-0.508-3.051-0.883c-1.66-0.642-3.252-1.512-4.778-2.609   c-1.525-1.097-2.864-2.462-4.014-4.095c-1.152-1.632-2.075-3.545-2.77-5.741c-0.696-2.194-1.044-4.71-1.044-7.548   c0-2.622,0.241-4.844,0.723-6.664c0.482-1.819,0.964-3.264,1.445-4.336c0.267-0.482,0.534-0.99,0.803-1.526   c0.267-0.534,0.428-0.855,0.482-0.964c0.267-0.374,0.522-0.735,0.763-1.084c0.241-0.347,0.522-0.682,0.843-1.004   c1.552-1.873,3.559-3.479,6.022-4.817c2.461-1.337,5.566-2.007,9.314-2.007c3.425,0,6.329,0.59,8.712,1.767   c2.381,1.178,4.336,2.744,5.861,4.697c1.525,1.955,2.636,4.229,3.332,6.825c0.695,2.597,1.044,5.313,1.044,8.149   c0,0.75,0,1.473,0,2.168c0,0.642-0.028,1.339-0.08,2.088H475.684z M494.391,88.488c-0.108-1.177-0.268-2.341-0.482-3.493   c-0.214-1.15-0.75-2.288-1.606-3.412c-0.642-0.855-1.312-1.512-2.007-1.967c-0.697-0.454-1.365-0.789-2.007-1.004   c-0.642-0.213-1.218-0.348-1.726-0.402c-0.509-0.053-0.871-0.08-1.084-0.08c-0.161,0-0.536,0.027-1.124,0.08   c-0.59,0.054-1.272,0.201-2.048,0.442c-0.776,0.241-1.58,0.642-2.409,1.204c-0.831,0.562-1.593,1.353-2.288,2.369   c-0.857,1.393-1.379,2.677-1.566,3.854c-0.188,1.178-0.309,1.981-0.361,2.409H494.391z"/>
	<path class="st1" d="M536.72,113.378V93.065c-0.054-2.515-0.161-4.509-0.321-5.982c-0.16-1.472-0.535-2.796-1.124-3.975   c-0.375-0.695-0.803-1.271-1.285-1.726c-0.482-0.454-1.098-0.869-1.847-1.245c-0.268-0.107-0.682-0.241-1.244-0.401   c-0.562-0.16-1.218-0.241-1.967-0.241c-0.375-0.053-1.084,0.014-2.128,0.201c-1.044,0.188-2.155,0.737-3.332,1.646   c-0.964,0.75-1.726,1.58-2.288,2.489c-0.562,0.911-0.977,1.901-1.245,2.971c-0.268,1.071-0.455,2.181-0.562,3.332   c-0.108,1.152-0.16,2.342-0.16,3.573v19.671h-11V81.423c0-1.873-0.027-3.559-0.08-5.059c-0.054-1.498-0.134-3.184-0.241-5.058   h10.518v6.503c0.482-0.642,1.017-1.285,1.606-1.927c0.803-0.91,1.606-1.606,2.409-2.087c0.803-0.482,1.338-0.803,1.606-0.964   c1.606-0.909,3.104-1.498,4.496-1.766c1.391-0.267,2.863-0.401,4.416-0.401c2.034,0,3.706,0.214,5.018,0.642   c1.311,0.429,2.395,0.91,3.252,1.445c0.428,0.268,0.95,0.656,1.566,1.164c0.615,0.509,1.297,1.298,2.047,2.369   c0.642,0.857,1.137,1.794,1.485,2.81c0.347,1.017,0.602,2.141,0.763,3.372c0.161,1.232,0.267,2.623,0.321,4.175   c0.053,1.553,0.107,3.292,0.16,5.219v21.518H536.72z"/>
	<path class="st1" d="M567.149,71.306h9.876v8.19h-9.876v18.467c0.107,2.035,0.602,3.707,1.485,5.018   c0.883,1.312,2.529,1.967,4.938,1.967c0.91,0,1.699-0.08,2.369-0.241c0.669-0.161,1.164-0.294,1.485-0.401l0.241,8.591   c-1.714,0.429-3.091,0.723-4.135,0.883c-1.044,0.161-1.995,0.241-2.85,0.241c-2.356,0-4.35-0.295-5.982-0.883   c-1.634-0.588-2.931-1.311-3.894-2.168c-1.071-0.909-1.941-2.088-2.61-3.533c-0.67-1.445-1.138-3.292-1.405-5.54   c-0.108-1.07-0.161-2.007-0.161-2.81c0-0.855,0-1.498,0-1.927V79.495h-8.109v-8.19h8.109v-8.431l10.518-3.372V71.306z"/>
	<rect width="84.237" x="56.693" height="56.693" y="56.693" class="st2"/>
	<path class="st3" d="M140.93,113.386v-9.971h-32.11c-0.875,4.577-1.614,8.458-1.901,9.971H140.93L140.93,113.386z"/>
	<polygon class="st3" points="56.693,103.415 56.693,113.386 90.463,113.386 88.209,103.415 56.693,103.415  "/>
	<path class="st1" d="M73.288,79.881l-2.455-10.294h20.965l6.942,30.277l4.421-19.656c2.159-8.599,2.974-10.621,15.12-10.621   c2.637,0,8.742,0,8.742,0s-1.768,7.922-3.956,16.517c-0.84,3.345-8.144,2.942-7.773-0.17c0.039-0.32,0.38-2.619,0.652-4.259   c0.403-2.367-2.372-2.656-2.866-0.321c-0.357,1.669-1.957,10.071-3.457,17.872h31.307V56.693H56.693v42.532h30.572L82.91,79.898   L73.288,79.881L73.288,79.881z"/>
</g>
</svg>

    </span>
{% endblock %}
`;var{Component:lt}=Shopware;lt.register("sw-vrpayment-settings-icon",{template:q});var U=`<mt-card class="mt-card"
		 :title="$tc('vrpayment-settings.settingForm.storefrontOptions.cardTitle')">
	<sw-container>
		<div v-if="actualConfigData" class="vrpayment-settings-storefront-options-fields">
			<sw-inherit-wrapper
					v-model:value="actualConfigData[CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED]"
					:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED]"
					:customInheritationCheckFunction="checkBoolFieldInheritance">
				<template #content="props">
					<sw-switch-field
							:name="CONFIG_STOREFRONT_INVOICE_DOWNLOAD_ENABLED"
							bordered
							:mapInheritance="props"
							:label="$tc('vrpayment-settings.settingForm.storefrontOptions.invoiceDownloadEnabled.label')"
							:helpText="$tc('vrpayment-settings.settingForm.storefrontOptions.invoiceDownloadEnabled.tooltipText')"
							:disabled="props.isInherited"
							:value="props.currentValue"
							@update:value="props.updateCurrentValue">
					</sw-switch-field>
				</template>
			</sw-inherit-wrapper>
		</div>
	</sw-container>
</mt-card>

`;var{Component:dt,Mixin:mt}=Shopware;dt.register("sw-vrpayment-storefront-options",{template:U,name:"VRPaymentStorefrontOptions",mixins:[mt.getByName("notification")],props:{actualConfigData:{type:Object,required:!0},allConfigs:{type:Object,required:!0},selectedSalesChannelId:{required:!0},isLoading:{type:Boolean,required:!0}},data(){return{...l}},methods:{checkTextFieldInheritance(e){return typeof e!="string"?!0:e.length<=0},checkNumberFieldInheritance(e){return typeof e!="number"?!0:e.length<=0},checkBoolFieldInheritance(e){return typeof e!="boolean"}}});var H=`<mt-card class="mt-card"
		 :title="$tc('vrpayment-settings.settingForm.advancedOptions.cardTitle')">
	<sw-container>
		<div v-if="actualConfigData" class="vrpayment-settings-advanced-options-fields">
			<sw-inherit-wrapper
					v-model:value="actualConfigData[CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED]"
					:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED]"
					:customInheritationCheckFunction="checkBoolFieldInheritance">
				<template #content="props">
					<sw-switch-field
							:name="CONFIG_STOREFRONT_WEBHOOKS_UPDATE_ENABLED"
							bordered
							:mapInheritance="props"
							:label="$tc('vrpayment-settings.settingForm.advancedOptions.webhooksUpdateEnabled.label')"
							:helpText="$tc('vrpayment-settings.settingForm.advancedOptions.webhooksUpdateEnabled.tooltipText')"
							:disabled="props.isInherited"
							:value="props.currentValue"
							@update:value="props.updateCurrentValue">
					</sw-switch-field>
				</template>
			</sw-inherit-wrapper>

			<sw-inherit-wrapper
					v-model:value="actualConfigData[CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED]"
					:inheritedValue="selectedSalesChannelId == null ? null : allConfigs['null'][CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED]"
					:customInheritationCheckFunction="checkBoolFieldInheritance">
				<template #content="props">
					<sw-switch-field
							:name="CONFIG_STOREFRONT_PAYMENTS_UPDATE_ENABLED"
							bordered
							:mapInheritance="props"
							:label="$tc('vrpayment-settings.settingForm.advancedOptions.paymentsUpdateEnabled.label')"
							:helpText="$tc('vrpayment-settings.settingForm.advancedOptions.paymentsUpdateEnabled.tooltipText')"
							:disabled="props.isInherited"
							:value="props.currentValue"
							@update:value="props.updateCurrentValue">
					</sw-switch-field>
				</template>
			</sw-inherit-wrapper>
		</div>
	</sw-container>
</mt-card>

`;var{Component:pt,Mixin:ht}=Shopware;pt.register("sw-vrpayment-advanced-options",{template:H,name:"VRPaymentAdvancedOptions",inject:["acl"],mixins:[ht.getByName("notification")],props:{actualConfigData:{type:Object,required:!0},allConfigs:{type:Object,required:!0},selectedSalesChannelId:{required:!0},isLoading:{type:Boolean,required:!0}},data(){return{...l}},methods:{checkTextFieldInheritance(e){return typeof e!="string"?!0:e.length<=0},checkNumberFieldInheritance(e){return typeof e!="number"?!0:e.length<=0},checkBoolFieldInheritance(e){return typeof e!="boolean"}}});var K={"sw-privileges":{permissions:{parents:{vrpayment:"VRPayment plugin"},vrpayment:{label:"VRPayment berechtigungen"}}},"vrpayment-settings":{general:{descriptionTextModule:"VRPayment-Einstellungen",mainMenuItemGeneral:"VRPayment"},header:"VRPayment",messageNotBlank:"Dieser Wert sollte nicht leer sein.",salesChannelCard:{button:{description:"Klicken Sie auf diese Schaltfl\xE4che, um VRPayment als Standard-Zahlungsabwickler im ausgew\xE4hlten Vertriebskanal festzulegen",label:"VRPayment als Standard-Zahlungsabwickler festlegen"},messageDefaultPaymentError:"VRPayment als Standard-Zahlungsabwickler konnte nicht festgelegt werden..",messageDefaultPaymentUpdated:"VRPayment als Standard-Zahlungsabwickler wurde festgelegt."},settingForm:{credentials:{applicationKey:{label:"Application Key",tooltipText:"Der Anwendungsschl\xFCssel wird verwendet, um dieses Plugin mit der API VRPayment zu authentifizieren."},cardTitle:"Anmeldedaten",spaceId:{label:"Space ID",tooltipText:"Die Space ID wird verwendet, um dieses Plugin mit der API VRPayment zu authentifizieren."},userId:{label:"User ID",tooltipText:"Die Benutzer-ID wird verwendet, um dieses Plugin mit der VRPayment-API zu authentifizieren."},button:{description:"Klicken Sie auf diese Schaltfl\xE4che, um die VRPayment API zu testen",label:"API Verbindung testen"},alert:{title:"API-Test",successMessage:"Die Verbindung wurde erfolgreich getestet.",errorMessage:"Die Verbindung ist fehlgeschlagen. Versuchen Sie es erneut."}},messageSaveSuccess:"VRPayment-Einstellungen wurden gespeichert.",messageOrderDeliveryStateError:"VRPayment OrderDeliveryState konnte nicht gespeichert werden.",messageOrderDeliveryStateUpdated:"VRPayment OrderDeliveryState wurde aktualisiert.",messagePaymentMethodConfigurationError:"VRPayment PaymentMethodConfiguration konnte nicht gespeichert werden. Bitte \xFCberpr\xFCfen Sie Ihre Anmeldedaten.",messagePaymentMethodConfigurationUpdated:"VRPayment PaymentMethodConfiguration wurde registriert.",messageWebHookError:"VRPayment WebHook konnte nicht gespeichert werden. Bitte \xFCberpr\xFCfen Sie Ihre Zugangsdaten.",messageWebHookUpdated:"VRPayment WebHook wurde aktualisiert.",options:{cardTitle:"Optionen",emailEnabled:{label:"Auftragsbest\xE4tigung per E-Mail senden",tooltipText:"Wenn diese Einstellung aktiviert ist, erhalten Ihre Kunden eine E-Mail von Ihrem Gesch\xE4ft, wenn die Zahlung ihrer Bestellung autorisiert ist."},orderCloseEnabled:{label:"Bestellung bei fehlgeschlagener Zahlung offen halten",tooltipText:"Wenn diese Einstellung aktiviert ist, bleibt die Bestellung auch bei fehlgeschlagenen Zahlungen offen."},gdprModeEnabled:{label:"DSGVO-Modus",tooltipText:"Wenn aktiviert, werden beim Abrufen der verf\xFCgbaren Zahlungsarten keine Kundendaten an die VR Payment-Plattform \xFCbermittelt. Sie werden erst beim Aufgeben der Bestellung gesendet. Dadurch kann der Shop Zahlungsarten anzeigen, die der Kunde nicht ausw\xE4hlen kann, weil sie f\xFCr diesen Kunden auf der VR Payment-Plattform nicht verf\xFCgbar sind."},integration:{label:"Integration",options:{iframe:"Iframe",payment_page:"Payment Page"},tooltipText:"Integration"},lineItemConsistencyEnabled:{label:"Konsistenz der Einzelposten",tooltipText:"Wenn diese Option aktiviert ist, stimmen die Summen der Einzelposten in VRPaymentPayment immer mit der Shopware-Bestellsumme \xFCberein."},productCustomFieldsAllowList:{label:"Produkt-Zusatzfelder (Allow-List)",tooltipText:"W\xE4hlen Sie die Produkt-Zusatzfelder aus, die als Positions-Attribute an VRPaymentPayment \xFCbertragen werden. Keine Auswahl = es werden keine Zusatzfelder \xFCbertragen."},spaceViewId:{label:"Space View ID",tooltipText:"Space View ID"}},save:"Speichern",storefrontOptions:{cardTitle:"Storefront-Optionen",invoiceDownloadEnabled:{label:"Rechnung Download",tooltipText:"Wenn diese Einstellung aktiviert ist, k\xF6nnen Ihre Kunden Auftragsrechnungen von VRPayment herunterladen."}},advancedOptions:{cardTitle:"Erweiterte-Optionen",webhooksUpdateEnabled:{label:"Webhooks-Update",tooltipText:"Wenn diese Einstellung aktiviert ist, wird das Webhook-Update ausgel\xF6st, wenn Sie die Einstellungen speichern"},paymentsUpdateEnabled:{label:"Payments-Update",tooltipText:"Wenn diese Einstellung aktiviert ist, wird die Aktualisierung der Zahlungsmethoden ausgel\xF6st, wenn Sie die Einstellungen speichern"}},titleError:"Fehler",titleSuccess:"Erfolg"}}};var W={"sw-privileges":{permissions:{parents:{vrpayment:"VRPayment plugin"},vrpayment:{label:"VRPayment permissions"}}},"vrpayment-settings":{general:{descriptionTextModule:"VRPayment settings",mainMenuItemGeneral:"VRPayment"},header:"VRPayment",messageNotBlank:"This value should not be blank.",salesChannelCard:{button:{description:"Click this button to set VRPayment as default payment handler in the selected SalesChannel",label:"Set VRPayment as default payment handler"},messageDefaultPaymentError:"VRPayment as default payment could not be set.",messageDefaultPaymentUpdated:"VRPayment as default payment has been set."},settingForm:{credentials:{applicationKey:{label:"Application Key",tooltipText:"The Application Key is used to authenticate this plugin with the VRPayment API."},cardTitle:"Credentials",spaceId:{label:"Space ID",tooltipText:"The space ID is used to authenticate this plugin with the VRPayment API."},userId:{label:"User ID",tooltipText:"The user ID is used to authenticate this plugin with the VRPayment API."},button:{description:"Click this button to test the VRPayment API",label:"API connection test"},alert:{title:"API Test",successMessage:"The connection was successfully tested.",errorMessage:"The connection was failed. Try it again."}},messageSaveSuccess:"VRPayment settings have been saved.",messageOrderDeliveryStateError:"VRPayment OrderDeliveryState could not be saved.",messageOrderDeliveryStateUpdated:"VRPayment OrderDeliveryState has been updated.",messagePaymentMethodConfigurationError:"VRPayment PaymentMethodConfiguration could not be saved. Please check your credentials.",messagePaymentMethodConfigurationUpdated:"VRPayment PaymentMethodConfiguration has been registered.",messageWebHookError:"VRPayment WebHook could not be saved. Please check your credentials.",messageWebHookUpdated:"VRPayment WebHook has been updated.",messageHeadlessIntegrationError:"Iframe integration is only supported for Storefront Sales Channels.",messageGlobalIframeError:"Iframe integration cannot be set globally because you have non-Storefront Sales Channels.",options:{cardTitle:"Options",emailEnabled:{label:"Send order confirmation email",tooltipText:"If this setting is enabled your customers will receive an email from your store when their order payment is authorised"},orderCloseEnabled:{label:"Keep order open on failed payment",tooltipText:"If this setting is enabled the order will be kept open for failed payments"},gdprModeEnabled:{label:"GDPR mode",tooltipText:"When enabled, customer data is not shared with the VR Payment platform when fetching the available payment methods. It is sent only when the order is placed. Consequently, the shop may display payment methods that the customer cannot select, as they are not available for that customer on the VR Payment platform."},integration:{label:"Integration",options:{iframe:"Iframe",payment_page:"Payment Page"},tooltipText:"Integration"},lineItemConsistencyEnabled:{label:"Line item consistency",tooltipText:"If this option is enabled line item totals in VRPaymentPayment will always match Shopware order total"},productCustomFieldsAllowList:{label:"Product custom fields (allow list)",tooltipText:"Select the product custom fields that are transmitted as line item attributes to VRPaymentPayment. No selection = no custom fields are transmitted."},spaceViewId:{label:"Space View ID",tooltipText:"Space View ID"}},save:"Save",storefrontOptions:{cardTitle:"Storefront Options",invoiceDownloadEnabled:{label:"Invoice Download",tooltipText:"If this setting is enabled your customers will be able to download order invoices from VRPayment"}},advancedOptions:{cardTitle:"Advanced Options",webhooksUpdateEnabled:{label:"Webhooks Update",tooltipText:"If this setting is enabled webhook update will be triggered when you save settings"},paymentsUpdateEnabled:{label:"Payments Update",tooltipText:"If this setting is enabled payment methods update will be triggered when you save settings"}},titleError:"Error",titleSuccess:"Success"}}};var Q={"sw-privileges":{permissions:{parents:{vrpayment:"VRPayment brancher"},vrpayment:{label:"VRPayment autorisations"}}},"vrpayment-settings":{general:{descriptionTextModule:"Param\xE8tres de VRPayment",mainMenuItemGeneral:"VRPayment"},header:"VRPayment",messageNotBlank:"Cette valeur ne doit pas \xEAtre vide.",salesChannelCard:{button:{description:"Cliquez sur ce bouton pour d\xE9finir VRPayment comme gestionnaire de paiement par d\xE9faut dans le canal de vente s\xE9lectionn\xE9.",label:"D\xE9finir VRPayment comme gestionnaire de paiement par d\xE9faut"},messageDefaultPaymentError:"VRPayment comme paiement par d\xE9faut n'a pas pu \xEAtre d\xE9fini.",messageDefaultPaymentUpdated:"VRPayment comme paiement par d\xE9faut a \xE9t\xE9 d\xE9fini."},settingForm:{credentials:{applicationKey:{label:"Application Key",tooltipText:"La cl\xE9 d'application est utilis\xE9e pour authentifier ce plugin avec l'API."},cardTitle:"R\xE9f\xE9rences",spaceId:{label:"Space ID",tooltipText:"L'ID de l'espace est utilis\xE9 pour authentifier ce plugin avec l'API VRPayment.."},userId:{label:"User ID",tooltipText:"L'ID utilisateur est utilis\xE9 pour authentifier ce plugin avec l'API VRPayment."},button:{description:"Cliquez sur ce bouton pour tester l'API VRPayment.",label:"Test de connexion \xE0 l'API"},alert:{title:"Test API",successMessage:"La connexion a \xE9t\xE9 test\xE9e avec succ\xE8s.",errorMessage:"La connexion a \xE9chou\xE9. R\xE9essayez."}},messageSaveSuccess:"Les param\xE8tres de VRPayment ont \xE9t\xE9 enregistr\xE9s.",messageOrderDeliveryStateError:"Les param\xE8tres de VRPayment OrderDeliveryState n'ont pas pu \xEAtre enregistr\xE9s.",messageOrderDeliveryStateUpdated:"VRPayment OrderDeliveryState a \xE9t\xE9 mis \xE0 jour.",messagePaymentMethodConfigurationError:"VRPayment PaymentMethodConfiguration n'a pas pu \xEAtre enregistr\xE9. Veuillez v\xE9rifier vos informations d'identification.",messagePaymentMethodConfigurationUpdated:"VRPayment PaymentMethodConfiguration a \xE9t\xE9 enregistr\xE9.",messageWebHookError:"VRPayment WebHook n'a pas pu \xEAtre enregistr\xE9. Veuillez v\xE9rifier vos informations d'identification.",messageWebHookUpdated:"VRPayment WebHook a \xE9t\xE9 mis \xE0 jour.",options:{cardTitle:"Options",emailEnabled:{label:"Envoyer un e-mail de confirmation de commande",tooltipText:"Si ce param\xE8tre est activ\xE9, vos clients recevront un e-mail de votre magasin lorsque le paiement de leur commande sera autoris\xE9"},orderCloseEnabled:{label:"Garder la commande ouverte en cas de paiement \xE9chou\xE9",tooltipText:"Si ce param\xE8tre est activ\xE9, la commande sera gard\xE9e ouverte en cas d'\xE9chec de paiement."},gdprModeEnabled:{label:"Mode RGPD",tooltipText:"Lorsqu'il est activ\xE9, les donn\xE9es client ne sont pas transmises \xE0 la plateforme VR Payment lors de la r\xE9cup\xE9ration des moyens de paiement disponibles. Elles ne sont envoy\xE9es qu'au moment o\xF9 la commande est pass\xE9e. Par cons\xE9quent, la boutique peut afficher des moyens de paiement que le client ne peut pas s\xE9lectionner, car ils ne sont pas disponibles pour ce client sur la plateforme VR Payment."},integration:{label:"Integration",options:{iframe:"Iframe",payment_page:"Page de paiement"},tooltipText:"Integration"},lineItemConsistencyEnabled:{label:"Coh\xE9rence des postes de ligne",tooltipText:"Si cette option est activ\xE9e, les totaux des articles dans VRPaymentPayment correspondront toujours au total de la commande Shopware."},productCustomFieldsAllowList:{label:"Champs personnalis\xE9s produit (liste blanche)",tooltipText:"S\xE9lectionnez les champs personnalis\xE9s produit qui sont transmis comme attributs de ligne \xE0 VRPaymentPayment. Aucune s\xE9lection = aucun champ personnalis\xE9 n'est transmis."},spaceViewId:{label:"Space View ID",tooltipText:"Space View ID"}},save:"Enregistrer",storefrontOptions:{cardTitle:"Storefront Options",invoiceDownloadEnabled:{label:"T\xE9l\xE9chargement de facture",tooltipText:"Si ce param\xE8tre est activ\xE9, vos clients pourront t\xE9l\xE9charger les factures de commande depuis VRPayment"}},advancedOptions:{cardTitle:"Options avanc\xE9es",webhooksUpdateEnabled:{label:"Mise \xE0 jour des webhooks",tooltipText:"Si ce param\xE8tre est activ\xE9, la mise \xE0 jour des webhooks sera d\xE9clench\xE9e lorsque vous enregistrerez les param\xE8tres."},paymentsUpdateEnabled:{label:"Mise \xE0 jour des paiements",tooltipText:"Si ce param\xE8tre est activ\xE9, la mise \xE0 jour des m\xE9thodes de paiement sera d\xE9clench\xE9e lorsque vous enregistrez les param\xE8tres."}},titleError:"Erreur",titleSuccess:"Succ\xE8s"}}};var Y={"sw-privileges":{permissions:{parents:{vrpayment:"VRPayment brancher"},vrpayment:{label:"VRPayment autorisations"}}},"vrpayment-settings":{general:{descriptionTextModule:"Impostazioni VRPayment",mainMenuItemGeneral:"VRPayment"},header:"VRPayment",messageNotBlank:"Questo valore non dovrebbe essere vuoto.",salesChannelCard:{button:{description:"Fai clic su questo pulsante per impostare VRPayment come gestore di pagamento predefinito nel SalesChannel selezionato",label:"Imposta VRPayment come gestore di pagamento predefinito"},messageDefaultPaymentError:"Non \xE8 stato possibile impostare VRPayment come pagamento predefinito.",messageDefaultPaymentUpdated:"VRPayment come pagamento predefinito \xE8 stato impostato."},settingForm:{credentials:{applicationKey:{label:"Chiave di applicazione",tooltipText:"La chiave dell'applicazione \xE8 usata per autenticare questo plugin con l'API VRPayment."},cardTitle:"Credenziali",spaceId:{label:"ID spazio",tooltipText:"L'ID dello spazio \xE8 usato per autenticare questo plugin con l'API VRPayment."},userId:{label:"ID utente",tooltipText:"L'ID utente \xE8 usato per autenticare questo plugin con l'API VRPayment."},button:{description:"Fare clic su questo pulsante per testare l'API VRPayment.",label:"Test di connessione API"},alert:{title:"Test API",successMessage:"La connessione \xE8 stata testata con successo.",errorMessage:"La connessione \xE8 fallita. Riprovare."}},messageSaveSuccess:"Le impostazioni di VRPayment sono state salvate.",messageOrderDeliveryStateError:"VRPayment OrderDeliveryState non pu\xF2 essere salvato.",messageOrderDeliveryStateUpdated:"VRPayment OrderDeliveryState \xE8 stato aggiornato.",messagePaymentMethodConfigurationError:"VRPayment PaymentMethodConfiguration non pu\xF2 essere salvato. Per favore controlla le tue credenziali.",messagePaymentMethodConfigurationUpdated:"VRPayment PaymentMethodConfiguration \xE8 stato registrato.",messageWebHookError:"VRPayment WebHook non pu\xF2 essere salvato. Per favore controlla le tue credenziali.",messageWebHookUpdated:"VRPayment WebHook \xE8 stato aggiornato.",options:{cardTitle:"Opzioni",emailEnabled:{label:"Invia email di conferma dell'ordine",tooltipText:"Se questa impostazione \xE8 abilitata i tuoi clienti riceveranno un'email dal tuo negozio quando il pagamento del loro ordine sar\xE0 autorizzato"},orderCloseEnabled:{label:"Mantieni l'ordine aperto in caso di pagamento non riuscito.",tooltipText:"Se questa impostazione \xE8 abilitata, l'ordine rimarr\xE0 aperto in caso di mancato pagamento."},gdprModeEnabled:{label:"Modalit\xE0 GDPR",tooltipText:"Se abilitata, i dati del cliente non vengono condivisi con la piattaforma VR Payment durante il recupero dei metodi di pagamento disponibili. Vengono inviati solo al momento dell'invio dell'ordine. Di conseguenza, il negozio potrebbe mostrare metodi di pagamento che il cliente non pu\xF2 selezionare, poich\xE9 non sono disponibili per quel cliente sulla piattaforma VR Payment."},integration:{label:"Integrazione",options:{iframe:"Iframe",payment_page:"Pagina di pagamento"},tooltipText:"Integrazione"},lineItemConsistencyEnabled:{label:"Coerenza dell'elemento linea",tooltipText:"Se questa opzione \xE8 abilitata i totali degli articoli in VRPaymentPayment corrisponderanno sempre al totale dell'ordine Shopware"},productCustomFieldsAllowList:{label:"Campi personalizzati prodotto (allow list)",tooltipText:"Selezionare i campi personalizzati del prodotto che vengono trasmessi come attributi di posizione a VRPaymentPayment. Nessuna selezione = nessun campo personalizzato viene trasmesso."},spaceViewId:{label:"ID della vista spazio",tooltipText:"ID della vista spaziale"}},save:"Salva",storefrontOptions:{cardTitle:"Opzioni vetrina",invoiceDownloadEnabled:{label:"Scaricamento fattura",tooltipText:"Se questa impostazione \xE8 abilitata i tuoi clienti potranno scaricare le fatture degli ordini da VRPayment"}},advancedOptions:{cardTitle:"Opzioni avanzate",webhooksUpdateEnabled:{label:"Aggiornamento webhooks",tooltipText:"Se questa impostazione \xE8 abilitata l'aggiornamento dei webhook sar\xE0 attivato quando si salvano le impostazioni"},paymentsUpdateEnabled:{label:"Aggiornamento pagamenti",tooltipText:"Se questa impostazione \xE8 abilitata l'aggiornamento dei metodi di pagamento verr\xE0 attivato quando si salvano le impostazioni"}},titleError:"Errore",titleSuccess:"Successo"}}};var{Module:_t}=Shopware;_t.register("vrpayment-settings",{type:"plugin",name:"VRPayment",title:"vrpayment-settings.general.descriptionTextModule",description:"vrpayment-settings.general.descriptionTextModule",color:"#28d8ff",icon:"default-action-settings",version:"1.0.1",targetVersion:"1.0.1",snippets:{"de-DE":K,"en-GB":W,"fr-FR":Q,"it-IT":Y},routes:{index:{component:"vrpayment-settings",path:"index",meta:{parentPath:"sw.settings.index",privilege:"vrpayment.viewer"},props:{default:e=>({hash:e.params.hash})}}},settingsItem:{group:"plugins",to:"vrpayment.settings.index",iconComponent:"sw-vrpayment-settings-icon",backgroundEnabled:!0,privilege:"vrpayment.viewer"}});var p=Shopware.Classes.ApiService,g=class extends p{constructor(t,a,n="vrpayment"){super(t,a,n)}registerWebHooks(t=null){let a=this.getBasicHeaders(),n=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/configuration/register-web-hooks`;return this.httpClient.post(n,{salesChannelId:t},{headers:a}).then(i=>p.handleResponse(i))}checkApiConnection(t=null,a=null,n=null){let i=this.getBasicHeaders(),s=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/configuration/check-api-connection`;return this.httpClient.post(s,{spaceId:t,userId:a,applicationId:n},{headers:i}).then(o=>p.handleResponse(o))}setVRPaymentAsSalesChannelPaymentDefault(t=null){let a=this.getBasicHeaders(),n=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/configuration/set-vrpayment-as-sales-channel-payment-default`;return this.httpClient.post(n,{salesChannelId:t},{headers:a}).then(i=>p.handleResponse(i))}synchronizePaymentMethodConfiguration(t=null){let a=this.getBasicHeaders(),n=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/configuration/synchronize-payment-method-configuration`;return this.httpClient.post(n,{salesChannelId:t},{headers:a}).then(i=>p.handleResponse(i))}installOrderDeliveryStates(){let t=this.getBasicHeaders(),a=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/configuration/install-order-delivery-states`;return this.httpClient.post(a,{},{headers:t}).then(n=>p.handleResponse(n))}},Z=g;var h=Shopware.Classes.ApiService,y=class extends h{constructor(t,a,n="vrpayment"){super(t,a,n)}createRefund(t,a,n,i){let s=this.getBasicHeaders(),o=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/refund/create-refund/`;return this.httpClient.post(o,{salesChannelId:t,transactionId:a,quantity:n,lineItemId:i},{headers:s}).then(r=>h.handleResponse(r))}createRefundByAmount(t,a,n){let i=this.getBasicHeaders(),s=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/refund/create-refund-by-amount/`;return this.httpClient.post(s,{salesChannelId:t,transactionId:a,refundableAmount:n},{headers:i}).then(o=>h.handleResponse(o))}createPartialRefund(t,a,n,i){let s=this.getBasicHeaders(),o=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/refund/create-partial-refund/`;return this.httpClient.post(o,{salesChannelId:t,transactionId:a,refundableAmount:n,lineItemId:i},{headers:s}).then(r=>h.handleResponse(r))}},j=y;var J=Shopware.Classes.ApiService,b=class extends J{constructor(t,a,n="vrpayment"){super(t,a,n)}getTransactionData(t,a){let n=this.getBasicHeaders(),i=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/transaction/get-transaction-data/`;return this.httpClient.post(i,{salesChannelId:t,transactionId:a},{headers:n}).then(s=>J.handleResponse(s))}getInvoiceDocument(t,a){return this.fetchDocument(`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/transaction/get-invoice-document/${t}/${a}`,"invoice.pdf")}getPackingSlip(t,a){return this.fetchDocument(`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/transaction/get-packing-slip/${t}/${a}`,"packing-slip.pdf")}fetchDocument(t,a){return this.httpClient.get(t,{headers:this.getBasicHeaders(),responseType:"blob"}).then(n=>({blob:n.data,filename:this.parseFilename(n.headers["content-disposition"],a)}))}parseFilename(t,a){if(!t)return a;let n=t.match(/filename\*=UTF-8''([^;]+)/i);if(n)try{return decodeURIComponent(n[1])}catch{}let i=t.match(/filename="?([^";]+)"?/i);return i?i[1]:a}},X=b;var ee=Shopware.Classes.ApiService,_=class extends ee{constructor(t,a,n="vrpayment"){super(t,a,n)}createTransactionCompletion(t,a){let n=this.getBasicHeaders(),i=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/transaction-completion/create-transaction-completion/`;return this.httpClient.post(i,{salesChannelId:t,transactionId:a},{headers:n}).then(s=>ee.handleResponse(s))}},te=_;var ae=Shopware.Classes.ApiService,v=class extends ae{constructor(t,a,n="vrpayment"){super(t,a,n)}createTransactionVoid(t,a){let n=this.getBasicHeaders(),i=`${Shopware.Context.api.apiPath}/_action/${this.getApiBasePath()}/transaction-void/create-transaction-void/`;return this.httpClient.post(i,{salesChannelId:t,transactionId:a},{headers:n}).then(s=>ae.handleResponse(s))}},ne=v;var{Application:m}=Shopware;m.addServiceProvider("VRPaymentConfigurationService",e=>{let t=m.getContainer("init");return new Z(t.httpClient,e.loginService)});m.addServiceProvider("VRPaymentRefundService",e=>{let t=m.getContainer("init");return new j(t.httpClient,e.loginService)});m.addServiceProvider("VRPaymentTransactionService",e=>{let t=m.getContainer("init");return new X(t.httpClient,e.loginService)});m.addServiceProvider("VRPaymentTransactionCompletionService",e=>{let t=m.getContainer("init");return new te(t.httpClient,e.loginService)});m.addServiceProvider("VRPaymentTransactionVoidService",e=>{let t=m.getContainer("init");return new ne(t.httpClient,e.loginService)});})();
