/**
 * Dispute form – jQuery logic for request type toggling, validation, and submit
 */
(function ($) {
    'use strict';

    const $form = $('#dispute-form');
    const $aiSection = $('#ai-dispute-section');
    const $problemType = $('#problemType');
    const $message = $('#form-message');

    function showMessage(text, isError = false) {
        $message.removeClass('alert-success alert-danger').addClass(isError ? 'alert-danger' : 'alert-success');
        $message.text(text).show();
    }

    function hideMessage() {
        $message.hide();
    }

    function toggleAiSection() {
        const isAi = $('input[name="requestType"]:checked').val() === 'ai-dispute';
        $aiSection.toggle(isAi);
        $problemType.prop('required', isAi);
    }

    $('input[name="requestType"]').on('change', function () {
        toggleAiSection();
        hideMessage();
    });

    toggleAiSection(); // init on load in case of prefilled state

    $form.on('submit', function (e) {
        e.preventDefault();
        hideMessage();

        const data = {
            requestType: $('input[name="requestType"]:checked').val(),
            fullName: $('#fullName').val().trim(),
            email: $('#email').val().trim(),
            phone: $('#phone').val().trim(),
            refId: $('#refId').val().trim(),
            address: $('#address').val().trim(),
            additionalInfo: $('#additionalInfo').val().trim()
        };

        if (data.requestType === 'ai-dispute') {
            data.problemType = $problemType.val();
            data.aiDisputeDetails = $('#aiDisputeDetails').val().trim();
        }

        // client-side validation
        if (!data.fullName || !data.email) {
            showMessage('Please provide your full name and email.', true);
            return;
        }
        if (data.requestType === 'ai-dispute' && !data.problemType) {
            showMessage('Please select a problem type for your AI dispute.', true);
            return;
        }

        // TODO: replace with actual API/submit endpoint
        console.log('Dispute form data:', data);
        showMessage('Request submitted. Reference: D-' + Date.now().toString(36).toUpperCase() + '. We will respond within the timeframe required by your jurisdiction.');
        $form[0].reset();
        toggleAiSection();
    });
})(jQuery);
