<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');

if($_POST['id'] > 0 && $_POST['month'] > 0){
	$property_enums = CIBlockPropertyEnum::GetList(Array("DEF"=>"DESC", "SORT"=>"ASC"), Array("IBLOCK_ID"=>5, "CODE"=>"MONTH"));
	$month = 0;
	while($enum_fields = $property_enums->GetNext()){
		if(intval($_POST['month']) == intval($enum_fields["XML_ID"])){
			$month = $enum_fields["ID"];
		}
	}
	if($month > 0){
		CIBlockElement::SetPropertyValuesEx($_POST['id'], false, array("MONTH" => $month));
		echo "Success";
	} else {
		echo "Error";
	}
} else {
	echo "Error";
}
?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>