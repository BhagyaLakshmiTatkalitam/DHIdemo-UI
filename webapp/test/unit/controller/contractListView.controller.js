/*global QUnit*/

sap.ui.define([
	"com/dhi/contractmgmt/dhicotractmgms/controller/contractListView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("contractListView Controller");

	QUnit.test("I should test the contractListView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
