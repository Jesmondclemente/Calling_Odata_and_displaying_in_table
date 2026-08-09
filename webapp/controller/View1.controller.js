sap.ui.define([
    "sap/ui/core/mvc/Controller",
    	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
    "sap/ui/model/odata/v2/ODataModel"
], (Controller, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("project1123.controller.View1", {
        onInit() {
            const oModel = this.getOwnerComponent().getModel();

            //var odata = new ODataModel();
            oModel.read("/Customers", {
                urlParameters: {
                  //  $top: 1
                //"$filter": "CustomerID eq 'ANATR'"
                },
                success: (oData) => {
                    if (oData.results && oData.results.length) {
                        const oCustomer = oData.results[0];
                        const sPath = oModel.createKey("/Customers", {
                            CustomerID: oCustomer.CustomerID
                            //CustomerID: "ANATR"                            
                        });

                        //this.byId("customerForm").bindElement(sPath);
                        this.byId("table1").bindElement("/Customers");
                    }
                }
            });
        },
        onSearch: function (oEvent) {
			var aFilters = [];
			var sQuery = oEvent.getSource().getValue();
			if (sQuery && sQuery.length > 0) {
				var filter = new Filter("CustomerID", FilterOperator.Contains, sQuery);
				aFilters.push(filter);
            //else

			}
            var oTable = this.byId("table1");
            if (oTable) {
                var oBinding = oTable.getBinding("rows");
                if (oBinding) {
                    oBinding.filter(aFilters);
                }
            }            
        //   const oModel = this.getOwnerComponent().getModel();            
        //     oModel.read("/Customers", {
        //         urlParameters: {
        //           //  $top: 1
        //         "$filter": "CustomerID eq '" + sQuery + "'"
        //         },             
        //         success: (oData) => {
        //             if (oData.results && oData.results.length) {
        //                 const oCustomer = oData.results[0];
        //                 const sPath = oModel.createKey("/Customers", {
        //                     CustomerID: oCustomer.CustomerID
        //                     //CustomerID: "ANATR"                            
        //                 });
        //                 this.byId("customerForm").bindElement(sPath);
        //             }
        //         }});            
            debugger;
        },
        
       formatCityRegion: function (sCity, sRegion) {
            if (sCity && sRegion) {
                return sCity + ", " + sRegion;
            } else if (sCity) {
                return sCity;
            } else if (sRegion) {
                return sRegion;
            } else {
                return "";
            }
        } 
    });
});