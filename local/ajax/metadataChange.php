<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
global $USER;
if (!$USER->IsAuthorized()) {
    echo "Error: Unauthorized";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}
if((int)$_POST['id'] > 0 && (int)$_POST['god'] > 0 && (int)$_POST['vid'] && (int)$_POST['type']){
	if($_POST['warning'] != 0 && ($_POST['god'] != $_POST['defailt_god'] || $_POST['vid'] != $_POST['defailt_vid'])) {
		echo "Warning";
	} else {
		CIBlockElement::SetPropertyValuesEx((int)$_POST['id'], false, array("VID" => (int)$_POST['vid']));
		CIBlockElement::SetPropertyValuesEx((int)$_POST['id'], false, array("TYPE" => (int)$_POST['type']));
		CIBlockElement::SetPropertyValuesEx((int)$_POST['id'], false, array("GOD" => (int)$_POST['god']));
		echo "Success";
	}
} else {
	echo "Error";
}
?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>