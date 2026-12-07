<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
global $USER;
if (!$USER->IsAuthorized()) {
    echo "Error: Unauthorized";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}

$id = (int)$_POST['id'];
$json = (string)$_POST['json'];
if ($id <= 0 || !json_decode($json, true)) {
    echo "Error: Invalid request";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}

$el = new CIBlockElement;

$arLoadProductArray = array(
	"PREVIEW_TEXT_TYPE" =>"html",
	"PREVIEW_TEXT_TEXT" => $json,
);
// с помощью Add обновляем элемент
if ($newElement = $el->Update($id, $arLoadProductArray)) {
    echo "Элемент обновлен: " . $newElement;
} else {
    echo "Error: " . $el->LAST_ERROR;
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>