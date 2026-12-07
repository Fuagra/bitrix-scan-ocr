<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
if($_POST['id'] > 0 && $_POST['god'] > 0 && $_POST['vid'] && $_POST['type']){
	if($_POST['warning'] != 0 && ($_POST['god'] != $_POST['defailt_god'] || $_POST['vid'] != $_POST['defailt_vid'])) {
		echo "Warning";
	} else {
		CIBlockElement::SetPropertyValuesEx($_POST['id'], false, array("VID" => $_POST['vid']));
		CIBlockElement::SetPropertyValuesEx($_POST['id'], false, array("TYPE" => $_POST['type']));
		CIBlockElement::SetPropertyValuesEx($_POST['id'], false, array("GOD" => $_POST['god']));
		echo "Success";
	}
} else {
	echo "Error";
}
?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>